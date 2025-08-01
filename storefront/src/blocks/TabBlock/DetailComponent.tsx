import React, { useRef, useState } from "react"
import RichText from "src/components/RichText"

type Props = {
  items: any
}

const DetailComponent: React.FC<Props> = ({ items }) => {
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})
  const [activeId, setActiveId] = useState<string>(items[0]?.id || "")

  const handleClick = (id: string) => {
    setActiveId(id)
    const el = sectionRefs.current[id]
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="flex border border-black p-4 gap-8 my-12 max-h-dvh">
      <div className="w-1/3 border-r border-black pr-3 mt-3 hidden md:flex">
        <ul>
          {items.map((item: any) => (
            <li
              key={item.id}
              className={`py-2 cursor-pointer font-dm text-sm ${
                activeId === item.id
                  ? "text-secondary border-l-2 pl-3 border-secondary"
                  : ""
              }`}
              onClick={() => handleClick(item.id)}
            >
              {item.title}
            </li>
          ))}
        </ul>
      </div>
      <div className="md:w-2/3 overflow-y-auto no-scrollbar">
        {items.map((item: any, idx: number) => (
          <div
            key={item.id}
            id={item.id}
            ref={(el) => {
              sectionRefs.current[item.id] = el
            }}
          >
            <h3 className="text-2xl font-caslon mb-3 mt-3">{item.title}</h3>
            <div
              className={`pb-4 font-dm text-sm font-normal border-black${
                idx !== items.length - 1 ? " border-b" : ""
              }`}
            >
              <RichText data={item.description} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DetailComponent
