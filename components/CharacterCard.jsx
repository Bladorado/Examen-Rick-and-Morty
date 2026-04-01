import Image from "next/image";
export default function CharacterCard({ personajes,setPersonajes }) {

    const urlExterna = "https://rickandmortyapi.com/api/character"; 

    return (
        <div>
            <h1 className="text-center font-bold">HOLA SOY CARD</h1>
            <div className="">
                {personajes.map((id) => (
                    <div key={id.name} className="hover:bg-gray-50 transition">
                        <div className="px-6 py-4 flex flex-col items-center border m-4 rounded-2xl">
                              <div className="px-6 py-4 font-medium text-slate-700">{id.name}</div>
                          <div>
                              <Image
                                width={200}
                                height={200}
                                src={personajes.image}
                                alt='personajes de Rick and Morty'
                                className="rounded-lg shadow-2xl w-sm"
                            />
                          </div>
                            <div className="px-6 py-4 text-slate-600">{id.status}</div>


                        </div>

                    </div>
                ))}
            </div>
        </div >
    )
}