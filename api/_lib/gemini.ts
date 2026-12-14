import { SYSTEM_PROMPT } from "./prompt.js"

export const callGemini = async (prompt: string): Promise<unknown> => {
  const apiKey = process.env.GEMINI_API_KEY
  const model = process.env.GEMINI_MODEL
  if (!apiKey || !model) throw new Error('Missing Gemini configuration')
  const started = Date.now()
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: {
        'x-goog-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json', // forces valid JSON output
          maxOutputTokens: 8192,
        },
      }),
    }
  )
  

  if (!response.ok) throw new Error(`Gemini error ${response.status}`)

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> }
      finishReason?: string
    }>
    usageMetadata?: unknown
  }
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) throw new Error('Empty response from Gemini')
    const candidate = data.candidates?.[0]

console.log('gemini metrics', {
  ms: Date.now() - started,
  finishReason: candidate?.finishReason,
  tokens: data.usageMetadata, // prompt / output / total token counts
})

if (candidate?.finishReason === 'MAX_TOKENS') {
  throw new Error('Plan was cut off (max tokens reached)')
}

  return JSON.parse(text)
}