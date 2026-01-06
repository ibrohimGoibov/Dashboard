import { useEffect, useState } from "react"
import useBearStore from "../store/store"
import { useForm } from "react-hook-form"
import { Link } from "react-router-dom"
import { Button, Modal } from 'antd';

type Inputs = {
  name: string
  level: string | number
}


const Dashboard = () => {
console.log("1");

  const bears = useBearStore((state: any) => state.bears)
  const increasePopulation = useBearStore((state: any) => state.increasePopulation)
  const data = useBearStore((state: any) => state.data)
  const getTodo = useBearStore((state: any) => state.getTodo)
  const deleteTodo = useBearStore((state:any) => state.deleteTodo)
  const addTodo = useBearStore((state:any) => state.addTodo)
  const editTodo = useBearStore((state:any) => state.editTodo)
  const { register, handleSubmit, reset } = useForm<Inputs>()
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null)
  const [editName, setEditName] = useState("")
  const [editLevel, setEditLevel] = useState("Elite")

  const showModal = (item: any) => {
  setEditId(item.id)
  setEditName(item.name)
  setEditLevel(item.level)
  setIsModalOpen(true)
}

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    getTodo()
  }, [])

  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-center justify-between p-6 rounded-2xl border border-gray-200 shadow-lg">
        <div>
          <h2 className="text-sm uppercase tracking-wide">
            Total bears
          </h2>
          <p className="text-4xl font-bold">
            {bears}
          </p>
        </div>

        <button
          onClick={increasePopulation}
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-md"
        >
          +1 Bear
        </button>
      </div>
      <form
  onSubmit={handleSubmit(async (data) => {
    await addTodo(data)
    reset()
  })}
  className="flex items-center gap-4 justify-center"
>
  <input
    {...register("name", { required: true })}
    placeholder="Name"
    className="border px-4 py-2 rounded-lg w-[400px]"
  />

  <select
    {...register("level", { required: true })}
    className="border px-4 py-2 w-[80px] h-[40px] rounded-lg"
  >
    <option value="Elite">Elite</option>
    <option value="Field">Field</option>
  </select>

  <button
    type="submit"
    className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
  >
    Add
  </button>
</form>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {data.map((e: any) => (
          <div
            key={e.id}
            className="p-6 rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition"
          >
            <div className="flex items-center justify-between">
                <div className="div">
            <h3 className="text-xl font-semibold ">
              {e.name}
            </h3>
            <p className="mt-2 text-sm ">
              Level: {e.level}
            </p>
        </div>
        <div className="flex items-center gap-[10px]">
        <button onClick={() => deleteTodo(e.id)}>Delete</button>
        <Link to={`/byId/${e.id}`}>Info</Link>
        <Button type="primary" onClick={() => showModal(e)}>
  Edit
</Button>

      <Modal
  title="Edit agent"
  open={isModalOpen}
  onOk={async () => {
    if (!editId) return
    await editTodo(editId, {
      name: editName,
      level: editLevel
    })
    setIsModalOpen(false)
  }}
  onCancel={handleCancel}
>
  <div className="flex flex-col gap-4">
    <input
      value={editName}
      onChange={(e) => setEditName(e.target.value)}
      className="border px-3 py-2 rounded"
    />
    <select
      value={editLevel}
      onChange={(e) => setEditLevel(e.target.value)}
      className="border px-3 py-2 rounded"
    >
      <option value="Elite">Elite</option>
      <option value="Field">Field</option>
    </select>
  </div>
</Modal>

        </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
