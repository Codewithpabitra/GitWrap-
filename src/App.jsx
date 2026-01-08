import Form from "./components/Form"


function App() {

  return (
    <div className="bg-zinc-900 min-h-screen h-auto text-neutral-300 flex flex-col justify-center items-center relative">
      <div className="absolute top-5">
        <h1 className="text-3xl text-center text-green-500 special-font font-bold ">GitWrap🥂</h1>
        <p className="text-xl text-center  pacific-font">Build for fun</p>
      </div>
      <Form />
    </div>
  )
}

export default App
