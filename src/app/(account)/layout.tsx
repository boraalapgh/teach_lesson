
export default function layout ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) { 
  return (
  <div className={` w-full mx-auto max-w-sm md:max-w-md lg:max-w-lg rounded-3xl border-4 border-light contain-content my-4 min-h-[843px] bg-background`}>
    {children}
  </div>)
}