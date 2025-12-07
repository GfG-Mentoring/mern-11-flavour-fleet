export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-center items-center w-full h-screen">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
