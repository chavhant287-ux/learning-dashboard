import { supabase } from "../lib/supabase"

export default async function Home() {
  const { data } = await supabase.from("courses").select("*")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-10 text-center">
        📚 Learning Dashboard
      </h1>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-3">

        {data?.map((course: any) => (
          <div
            key={course.id}
            className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition-all"
          >

            <h2 className="text-xl font-bold mb-2">
              {course.title}
            </h2>

            <p className="text-gray-500 mb-4">
              {course.icon_name}
            </p>

            {/* Progress */}
            <div className="w-full bg-gray-200 h-3 rounded-full">
              <div
                className="bg-green-500 h-3 rounded-full transition-all"
                style={{ width: `${course.progress}%` }}
              />
            </div>

            <p className="mt-2 text-sm text-gray-600">
              Progress: {course.progress}%
            </p>

          </div>
        ))}

      </div>
    </div>
  )
}