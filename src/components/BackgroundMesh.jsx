import { memo } from 'react'

function BackgroundMesh() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 bg-grad-radial" />
      <div className="absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-violet/20 blur-[100px] animate-float will-change-transform" />
      <div
        className="absolute top-1/3 right-0 h-[26rem] w-[26rem] rounded-full bg-cyan/15 blur-[100px] animate-float will-change-transform"
        style={{ animationDelay: '-4s' }}
      />
      <div
        className="absolute bottom-0 left-0 h-[24rem] w-[24rem] rounded-full bg-violet/10 blur-[90px] animate-float will-change-transform"
        style={{ animationDelay: '-2s' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  )
}

export default memo(BackgroundMesh)
