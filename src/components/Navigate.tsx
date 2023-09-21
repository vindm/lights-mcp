"use client"
import {useEffect} from "react"
import {useRouter} from 'next/navigation'

export default function Navigate(props) {
    const router = useRouter()

    useEffect(() => {
        router.replace(props.to)
    }, [])

    return <></>


}