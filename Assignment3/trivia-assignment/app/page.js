import Image from "next/image"

export default function Home() {
  return (
    <>
      <h2>Brick & Mortar</h2>
      <Image src={"/images/brick_mortar.jpg"} alt="" width={200} height={200}></Image>
    </>
  );
}