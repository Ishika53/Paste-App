import React, { useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { addToPastes, updateToPastes } from '../redux/pasteSlice'

const Home = () => {
  const [title, setTitle] = useState('')
  const [value, setValue] = useState('')

  const [searchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch=useDispatch();
  const allPastes=useSelector((state)=>state.paste.pastes);

  useEffect(()=>{
        if(pasteId) {
            const paste=allPastes.find((p)=>p._id===pasteId);
             setTitle(paste.title);
             setValue(paste.content);
        }
        },[pasteId])     

  function createPaste(){
    const paste={
        title: title,
        content: value,
        _id: pasteId ||
           Date.now().toString(36),
           createdAt: new Date().toISOString(),

    }
  





    if (pasteId){
        //update
        dispatch(updateToPastes(paste));
    }
    else{
        //create
        dispatch(addToPastes(paste));
    }

    // after creation or updation 
    setTitle('');
    setValue('');
    setSearchParams({});

  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Title + Button */}
      <div className="flex items-center justify-between max-w-5xl mx-auto">

        <input
          className="w-2/3 p-3 rounded-xl border border-gray-300 
                     outline-none focus:ring-2 focus:ring-blue-400"
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={createPaste}
          className="px-6 py-3 rounded-xl bg-blue-500 text-white 
                     font-semibold hover:bg-blue-600"
        >
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>

      </div>

      {/* Textarea */}
      <div className="max-w-5xl mx-auto mt-6">

        <textarea
          className="w-full h-96 p-4 rounded-xl border border-gray-300
                     outline-none resize-none
                     focus:ring-2 focus:ring-blue-400"
          value={value}
          placeholder="Enter your content here..."
          onChange={(e) => setValue(e.target.value)}
        />

      </div>

    </div>
  )
}

export default Home