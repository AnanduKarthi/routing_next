export default function ImagePageLayout({ children, modal }) {
  return (
    <>
      {modal}
      {children}
    </>
  );
}
