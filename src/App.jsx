import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
 
  const calonPeserta=[
    { nama: 'Tariq', nilaiUjian: 85 },
    { nama: 'Ziyad', nilaiUjian: 60 },
    { nama: 'Aisyah', nilaiUjian: 92 },
    { nama: 'Fulan', nilaiUjian: 70 },
    { nama: 'Khadijah', nilaiUjian: 88 }

    ];
    
    const pesertaLolos= calonPeserta.filter((santri) => santri.nilaiUjian >= 80);

    const daftarNamaLolos = pesertaLolos.map((santri) => santri.nama);


    console.log(daftarNamaLolos); 

  return (
    <div>Cek</div>
  )
}

export default App
