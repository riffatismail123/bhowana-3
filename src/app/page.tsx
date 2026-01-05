import React from 'react'

const page = () => {
  return (
    <div><figure className="relative md:h-screen bg-yellow-100 rounded-xl p-8 md:p-0">
  <img className="w-34 h-34 md:w-58 md:h-58 md:rounded-full mx-auto" src="/asif.jfif" alt="" width="384" height="512"/>
  <div className="flex-center text-center ml-120 text-justified font-bold absolute bottom-50">
    <blockquote>
      <h1>Asif langerah</h1>
      <p >
        “An aspiring results-driven AI expert and trainer, <br/>transforming complex AI concepts into practical skills,<br/>enabling professionals to grow & master AI with clarity,<br/>data-driven world. I am proud to be part of his team. ”
      </p>
    </blockquote>
    <figcaption className=" absolute-bottom font-bold">
      <div className="text-blue-400">
        Riffat ismail
      </div>
      <div className="text-slate-500">
        Staff Engineer, AI PAIB
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page
