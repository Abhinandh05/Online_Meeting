import React from 'react'
import MeetingTypeLIst from "@/components/MeetingTypeLIst";
import TimeDisplay from "@/components/TimeDisplay";

const Home = () => {
    return (
        <section className='flex size-full flex-col gap-10 text-white'>
            <div className='h-[300px] w-full rounded-[20px] hero-bg bg-cover'>
                <div className='flex h-full flex-col justify-between max-md:px-5 max-md:py-8 lg:p-11'>
                    <h2 className='glassmorphism max-w-[270px] rounded py-2 text-center text-base font-normal'>
                        Upcoming meeting at 12:30 PM
                    </h2>
                    <TimeDisplay />
                </div>
            </div>
            <MeetingTypeLIst />
        </section>
    )
}

export default Home;