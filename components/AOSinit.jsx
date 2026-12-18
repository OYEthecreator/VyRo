"use client"

import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"

export default function AOSInit() {
  useEffect(() => {
    AOS.init({
      duration: 1100,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 60,
      delay: 0,
      anchorPlacement: "top-bottom",
      throttleDelay: 50,
      debounceDelay: 80,
      disable: false,
    })

    // Refresh after mount so hero/section heights calculate correctly
    const refreshTimer = window.setTimeout(() => {
      AOS.refreshHard()
    }, 180)

    // Also refresh on image/font load so animations trigger on exact positions
    window.addEventListener("load", AOS.refresh)

   
  }, [])

  return null
}