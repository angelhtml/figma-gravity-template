"use client"

import { GetCheck } from "@/services/check/getCheck";
import { useEffect, useState } from "react";

export interface checkData {
    data: [];
    loading: boolean;
}

export const useCheck = () : checkData =>  {
    const [check, setCheck] = useState<checkData>({
        data: [],
        loading: true
    })

    useEffect(() =>{
        CheckData()
    },[])

    const CheckData = async () => {
        const getdata = await GetCheck()
        setCheck({
            data: getdata,
            loading: false
        })
    }

    return check
}