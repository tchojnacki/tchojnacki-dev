import { IconCaretDownFilled, IconCaretRightFilled } from "@tabler/icons-react"
import { useReducer } from "react"

import { cn } from "~/lib/cn"

const propertiesOf = (instance: object): [string, unknown][] => {
  const fields = Object.entries(instance)
  const getters = Object.entries(Object.getOwnPropertyDescriptors(Reflect.getPrototypeOf(instance)))
    .filter(e => typeof e[1].get === "function" && e[0] !== "__proto__")
    .map(([name]): [string, unknown] => [name, Reflect.get(instance, name)])
  return [...fields, ...getters]
}

interface PropertyNodeProps {
  name: string | null
  value: unknown
}

function PropertyNode({ name, value }: PropertyNodeProps) {
  const [open, toggleOpen] = useReducer(prev => !prev, false)

  const nameFrag = (() => {
    if (name === null) return <></>
    const formatted = name.replace("$", "#")
    const isIndex = !Number.isNaN(parseInt(name))
    return (
      <>
        <span className={isIndex ? "text-fg-subtle" : ""}>{formatted}</span>
        <span className="text-fg-subtle">:&nbsp;</span>
      </>
    )
  })()

  const typeFrag = (() => {
    if (Array.isArray(value)) {
      return <span className="text-accent-text">Array({value.length})</span>
    }
    if (typeof value === "object" && value !== null) {
      const constr = Reflect.getPrototypeOf(value)?.constructor.name
      return (
        <span className={cn(constr !== "Object" && "font-semibold", "text-accent-text")}>
          {constr}
        </span>
      )
    }
    return <span className="text-accent-text">{typeof value}</span>
  })()

  const childrenFrag = (() => {
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return " = []"
      }
      if (!open) {
        return " = [ ... ]"
      }
      return (
        <ol>
          {value.map((item: unknown, index) => (
            <PropertyNode key={index} name={index.toString()} value={item} />
          ))}
        </ol>
      )
    }
    if (typeof value === "object" && value !== null) {
      if (propertiesOf(value).length === 0) {
        return " = {}"
      }
      if (!open) {
        return " = { ... }"
      }
      return (
        <ul>
          {propertiesOf(value).map(([name, value]) => (
            <PropertyNode key={name} name={name} value={value} />
          ))}
        </ul>
      )
    }
    if (typeof value === "function") {
      return ""
    }
    if (typeof value === "string") {
      return ` = "${value}"`
    }
    return ` = ${String(value)}`
  })()

  const isExpandable = (() => {
    if (Array.isArray(value)) {
      return value.length > 0
    }
    if (typeof value === "object" && value !== null) {
      return propertiesOf(value).length > 0
    }
    return false
  })()

  const caretFrag = (() => {
    if (!isExpandable) {
      return <span className="mr-1 inline-block h-3 w-3"></span>
    }

    const Caret = open ? IconCaretDownFilled : IconCaretRightFilled

    return (
      <span className="inline-flex items-center">
        <Caret className="mr-1" aria-hidden="true" size={12} />
      </span>
    )
  })()

  return (
    <li className="pl-5">
      {isExpandable ? (
        <button
          type="button"
          aria-expanded={open}
          onClick={toggleOpen}
          className="inline-flex items-center text-left"
        >
          {caretFrag}
          {nameFrag}
          {typeFrag}
        </button>
      ) : (
        <span className="inline-flex items-center">
          {caretFrag}
          {nameFrag}
          {typeFrag}
        </span>
      )}
      {childrenFrag}
    </li>
  )
}

interface ObjectTreeProps {
  name: string | null
  value: unknown
}

export default function ObjectTree({ name, value }: ObjectTreeProps) {
  return (
    <figure
      className="my-6 overflow-x-auto rounded-lg border border-line bg-subtle p-3 font-mono text-sm leading-6 whitespace-nowrap text-fg"
      aria-label="An object tree."
    >
      <ul>
        <PropertyNode name={name} value={value} />
      </ul>
    </figure>
  )
}
