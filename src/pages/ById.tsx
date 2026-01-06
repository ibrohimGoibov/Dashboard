import axios from 'axios';
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';

const ById = () => {
    const {id} = useParams();
    const [data, setData] = useState<any>({})

    async function getById() {
        try {
            let {data} = await axios.get(`http://localhost:3000/data/${id}`)
            setData(data)
            console.log(data);
        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        getById()
    }, [id])
console.log("2");
  return (
    <div>
        <div className="min-h-screen flex items-center justify-center">
  <div className="w-[420px] p-8 rounded-2xl shadow-lg flex flex-col gap-4">
    <h2 className="text-xl font-semibold text-center">
      Agent Profile
    </h2>

    <div className="flex justify-between border px-[20px] py-[10px] rounded-[5px]">
      <span>Name</span>
      <span className="font-medium">{data.name}</span>
    </div>

    <div className="flex justify-between border px-[20px] py-[10px] rounded-[5px]">
      <span>Level</span>
      <span className="font-medium">{data.level}</span>
    </div>
    <Link className='text-center' to={'/dash'}>Go back</Link>
  </div>
</div>
    </div>
  )
}

export default ById