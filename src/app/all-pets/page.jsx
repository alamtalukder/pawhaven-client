import PetCard from '@/components/PetCard';
import React from 'react'

const AllPetsCollection = async () => {
    const res = await fetch("http://localhost:5000/allpets")
    const allPets = await res.json();
    console.log(allPets)
  return (
    <div>
      <div className='grid grid-cols-3 gap-5 max-w-7xl mx-auto mt-8'>
        {
            allPets.map(allPet => <PetCard key={allPet._id} allPet={allPet}></PetCard>)
        }
      </div>
    </div>
  )
}

export default AllPetsCollection; 
