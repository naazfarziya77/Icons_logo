import { useEffect, useState } from "react"

function Github() {

    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)


    useEffect(() => {
        try {
            fetch('https://api.github.com/users/naazfarziya77')
                .then(res => res.json())
                .then((response) => (
                    setData(response),
                    setLoading(false)
                )
                )
        }
        catch (e) {
            console.log("error loading data", e);
        }
    }, [])

    if (loading) {
        return <h1 className="text-orange-600 text-2xl text-center">Loading...</h1>
    }

    return (
        <>
            <h1 className="text-orange-600 text-2xl text-center bg-amber-300 "> Repositories: {data?.public_repos}
            </h1>
            <img src={data?.avatar_url} className="mx-auto rounded"></img >

        </>

    )
}

export default Github