import { useEffect, useState } from "react"

export interface testType {
    index: String | null
}

export const useTest = () : testType =>{
const [data, setData] = useState<testType>({index: null})

useEffect(() => {
    setData({index: "this is the test hook"})
},[])

return data
}