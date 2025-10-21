"use client"

import React from 'react'

type Props = {
  symbol: string
  company: string
  isInWatchlist: boolean
}

export default function WatchlistButton({ symbol }: Props) {
  return (
    <button
      className="inline-flex items-center rounded bg-blue-600 px-3 py-2 text-sm font-medium text-white"
      onClick={() => console.log(`Toggle watchlist ${symbol}`)}
    >
      Watchlist
    </button>
  )
}
