import { useForm, type SubmitHandler } from "react-hook-form"
import type { RunnerProfile } from "../../types"
import { FormInput } from "../ui/FormTextInput"
import { FormSelect } from "../ui/FormSelectInput"
import { PaceInput } from "../ui/PaceInput"
import { RaceTimeInput } from "../ui/RaceTimeInput"
import { useTrainingPlan } from '../../hooks/useTrainingPlan'
export default function TrainingInputForm (){
  const { generate, plan } = useTrainingPlan()
    const onSubmit: SubmitHandler<RunnerProfile> = (data) => {
      generate(data)
    }
    console.log('plan:', plan)
    const {
        handleSubmit,
        register,
        control,
        // watch,
        formState : {errors}
    } = useForm<RunnerProfile> ()
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="training-form-wrapper flex flex-col gap-6">
            {/* Goal Race */}
          <FormSelect
          name="goalRace"
          control={control}
          label="Goal Race"
          placeholder="Pick your distance"
          options={[
            { value: '5k', label: '5K' },
            { value: '10k', label: '10K' },
            { value: 'half-marathon', label: 'Half Marathon' },
            { value: 'marathon', label: 'Marathon 🏃' },
          ]}
          rules={{ required: 'Please select a race distance' }}
        />

      {/* Goal Date */}
      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-400">Goal Date</label>
        <input
          type="date"
          min={new Date().toISOString().split("T")[0]} // Set minimum date to today
          {...register("goalDate", { required: "Please pick a date" })}
          className="bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white"
        />
        {errors.goalDate && (
          <span className="border-red-500/70 focus:border-red-500 focus:ring-2 focus:ring-red-500/20">{errors.goalDate.message}</span>
        )}
      </div>

      {/* Weekly KM */}
      <FormInput
        name="weeklyKm"
        control={control}
        label="Weekly distance"
        type="number"
        unit="km"
        placeholder="40"
        rules={{
          required: 'Required',
          min: { value: 1, message: 'At least 1 km' },
          max: { value: 300, message: "That's a lot 👀" }
        }}
      />
      {/* Available Days */}
      <FormInput
        name="availableDays"
        control={control}
        label="Available days to train per week"
        type="number"
        unit="days"
        placeholder="4"
        rules={{
          required: 'Required',
          min: { value: 1, message: 'At least 1 day' },
          max: { value: 7, message: "You want to add more days to the week 👀 ?" }
        }}
        />

      {/* Experience Level */}
      <FormSelect
          name="experienceLevel"
          control={control}
          label="Experience Level"
          placeholder="Pick your distance"
          options={[
            { value: 'beginner', label: 'Beginner' },
            { value: 'intermediate', label: 'Intermediate' },
            { value: 'advanced', label: 'Advanced' }
          ]}
          rules={{ required: 'Please select your experience level' }}
        />
      <RaceTimeInput
        name="recentRaceTime"
        control={control}
        label="Recent Race Time"
        helperText="Your most recent race result at any distance."
        rules={{ required: 'optional' }}
      />
      <PaceInput
      name="goalPace"
      control={control}
      label="Goal Race Pace"
      helperText="Used to generate your threshold interval targets."
      rules={{ required: 'optional' }}
    />
    <FormInput
        name="extraNotes"
        control={control}
        label="Any important details to add ?"
        type="text"
        placeholder=""
        rules={{
          required: 'Optional'
        }}
        />

      <button
        type="submit"
        className="bg-white text-black font-medium rounded-lg px-6 py-3 hover:bg-zinc-200 transition-colors"
      >
        Generate My Plan →
      </button>
        </form>
    )
}