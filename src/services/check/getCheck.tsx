"use cache"

export const GetCheck = async () => {
        try{
            const req = await fetch("http://localhost:3001",{
                next:{revalidate: 60}}
            )
            const data = await req.json()

            return data

        }
        catch(err){
            console.log(err)
        }
    }