import type { VercelRequest, VercelResponse } from '@vercel/node'
import { buildUserPrompt, PROMPT_VERSION } from './_lib/prompt.js'
import { callGemini } from './_lib/gemini.js'
import { validateProfile } from './_lib/validate.js'
import { assessFeasibility } from '../src/utils/feasibility'
import { makePlanSchema } from '../src/schemas/plan'
import { checkPlanRules } from '../src/utils/inputChecks'
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' }) 
  }
   const invalid = validateProfile(req.body)
  if (invalid) return res.status(400).json({ error: invalid })

  const verdict = assessFeasibility(req.body)
  if (verdict.status === 'not_recommended') return res.status(200).json(verdict) // no AI call
  console.log('env check:', {
  hasKey: Boolean(process.env.GEMINI_API_KEY),
  model: process.env.GEMINI_MODEL,
})
  try {
    const raw = await callGemini(buildUserPrompt(req.body, verdict.weeks, verdict.status === 'tight'))
    const parsed = makePlanSchema(verdict.weeks).safeParse(raw)
    if (!parsed.success) {
      console.error('Invalid plan shape', PROMPT_VERSION, parsed.error.issues)
      return res.status(502).json({ error: 'The AI returned an invalid plan. Try again.' })
    }
    const issues = checkPlanRules(parsed.data, req.body) // from last time, log only for now
    if (issues.length) console.warn('Rule issues', PROMPT_VERSION, issues)

    return res.status(200).json({
      status: verdict.status, weeks: verdict.weeks, plan: parsed.data,
      startDate: /* race date minus weeks */ new Date(new Date(req.body.goalDate).getTime() - verdict.weeks * 604800000).toISOString().slice(0, 10),
      warning: verdict.status === 'tight' ? 'Short on time: this plan is conservative.' : undefined,
    })
  } catch (e) {
    console.error(e) // visible in Vercel logs, never sent to the client
    return res.status(500).json({ error: 'Could not generate your plan. Try again.' })
  }
}