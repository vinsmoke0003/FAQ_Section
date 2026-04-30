import React from 'react'
import Question from './FaqComponents';

type questionProps = {
    question: string;
    answer: string;
}

const question: questionProps[] = [
    {
        question: "How this work ?",
        answer: "Yet bed any for assistance indulgence unpleasing Not thoughts all exercise blessing Indulgence way everything joy alteration boisterous the attachment",
    },
    {
        question: "Are there any additional fees ?",
        answer: "Yet bed any for assistance indulgence unpleasing Not thoughts all exercise blessing Indulgence way everything joy alteration boisterous the attachment",
    },
    {
        question: "How can i get the app ?",
        answer: "Yet bed any for assistance indulgence unpleasing Not thoughts all exercise blessing Indulgence way everything joy alteration boisterous the attachment",
    },
    {
        question: "What feature do you offer and other not ?",
        answer: "Yet bed any for assistance indulgence unpleasing Not thoughts all exercise blessing Indulgence way everything joy alteration boisterous the attachment",
    },
];

const FAQsection = () => {

  return (
    <>
      <div className="container flex gap-8 justify-center align-middle py-20 w-[calc(100%-2rem)]">
        <div className="left flex flex-col gap-4 justify-center align-middle pl-8 w-full">
          <h1 className="text-4xl font-bold text-gray-900 leading-tight">
          Any questions? <br /> We got you.
        </h1>

        <p className="text-sm text-gray-500 leading-relaxed">
          Yet bed any for assistance indulgence unpleasing. Not thoughts all
          exercise blessing. Indulgence way everything joy alteration boisterous
          the attachment.
        </p>
          <div className="inline-flex items-center gap-2 text-sm text-blue-600 hover:gap-3 transition-all duration-200 w-fit">
            More FAQs 
            <span>→</span>
          </div>
        </div>
        <div className="right bg-teal-50 p-8 rounded-lg w-full">
          {question.map((item, index) => {
                    return <Question key={index} question={item.question} answer={item.answer} />
                })
                }
        </div>
      </div>
    </>
  )
}

export default FAQsection
