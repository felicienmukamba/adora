"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"

const studentSchema = z.object({
  firstName: z.string().min(1, "Le prénom est requis"),
  lastName: z.string().min(1, "Le nom est requis"),
  middleName: z.string().optional(),
  gender: z.string().min(1, "Le sexe est requis"),
  birthDate: z.string().min(1, "La date de naissance est requise"),
  birthPlace: z.string().optional(),
  nationality: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  fatherName: z.string().optional(),
  motherName: z.string().optional(),
  guardianName: z.string().optional(),
  guardianPhone: z.string().optional(),
  previousSchool: z.string().optional(),
  medicalNotes: z.string().optional(),
})

type StudentFormValues = z.infer<typeof studentSchema>

export function StudentForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      gender: "M",
    }
  })

  const onSubmit = async (data: StudentFormValues) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || "Une erreur est survenue lors de l'enregistrement.")
      }

      router.push("/dashboard/students")
      router.refresh()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-md border border-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Identité */}
        <div className="space-y-4 col-span-full md:col-span-2 lg:col-span-3">
          <h3 className="text-lg font-medium border-b pb-2">Identité de l'élève</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
          <input
            {...register("lastName")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Postnom</label>
          <input
            {...register("middleName")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
          <input
            {...register("firstName")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sexe *</label>
          <select
            {...register("gender")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
          </select>
          {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date de naissance *</label>
          <input
            type="date"
            {...register("birthDate")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.birthDate && <p className="text-red-500 text-xs mt-1">{errors.birthDate.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lieu de naissance</label>
          <input
            {...register("birthPlace")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Contact et Adresse */}
        <div className="space-y-4 col-span-full md:col-span-2 lg:col-span-3 mt-4">
          <h3 className="text-lg font-medium border-b pb-2">Contact et Origine</h3>
        </div>

        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
          <input
            {...register("address")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone élève</label>
          <input
            {...register("phone")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">École de provenance</label>
          <input
            {...register("previousSchool")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Parents / Tuteurs */}
        <div className="space-y-4 col-span-full md:col-span-2 lg:col-span-3 mt-4">
          <h3 className="text-lg font-medium border-b pb-2">Parents et Responsables</h3>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom du père</label>
          <input
            {...register("fatherName")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la mère</label>
          <input
            {...register("motherName")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom du tuteur/responsable</label>
          <input
            {...register("guardianName")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone responsable</label>
          <input
            {...register("guardianPhone")}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Notes médicales */}
        <div className="col-span-full mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes médicales ou observations</label>
          <textarea
            {...register("medicalNotes")}
            rows={3}
            className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          ></textarea>
        </div>
      </div>

      <div className="flex justify-end space-x-4 pt-4 border-t">
        <Button 
          type="button" 
          variant="outline" 
          onClick={() => router.back()}
          disabled={isLoading}
        >
          Annuler
        </Button>
        <Button 
          type="submit" 
          className="bg-blue-700 hover:bg-blue-800"
          disabled={isLoading}
        >
          {isLoading ? "Enregistrement..." : "Enregistrer l'élève"}
        </Button>
      </div>
    </form>
  )
}
