import axios from "axios"
import { create } from "zustand"

const useBearStore = create((set:any, get:any) => ({
  bears: 0,
  data: [],
  currentUser: null,
  isLoggedIn: false,
  increasePopulation: () =>
    set((state:any) => ({ bears: state.bears + 1 })),
  removeAllBears: () =>
    set({ bears: 0 }),
  getTodo: async () => {
    try {
      const res = await axios.get("http://localhost:3000/data")
      set({ data: res.data })
    } catch (error) {
      console.error(error)
    }
  },

  login: async (name:any) => {
    try {
      const res = await axios.get("http://localhost:3000/data")
      const user = res.data.find((u:any) => u.name == name)
      set({ currentUser: user, isLoggedIn: true })
    } catch (error) {
      console.error(error)
    }
  },
  logout: () => {
    set({ currentUser: null, isLoggedIn: false })
  },
  deleteTodo: async (id: number) => {
  try {
    await axios.delete(`http://localhost:3000/data/${id}`)
    await get().getTodo()
  } catch (error) {
    console.error(error)
  }
},
  addTodo: async (newTodo: any) => {
    try {
        await axios.post(`http://localhost:3000/data`, newTodo)
        await get().getTodo()
    } catch (error) {
        console.error(error);
    }
  },
  editTodo: async (id:number | string, edit:any) => {
    try {
        await axios.put(`http://localhost:3000/data/${id}`, edit)
        await get().getTodo()
    } catch (error) {
        console.error(error);
    }
  }

}))

export default useBearStore
