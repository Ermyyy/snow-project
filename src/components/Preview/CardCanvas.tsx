import type { Background, CardState } from "../../types/type-all";
import clsx from "clsx";
interface Props {
    state: CardState
    background: Background
    iref: React.RefObject<HTMLDivElement | null>
}
export function CardCanvas({state, iref, background} : Props) {
    return (
        <div ref={iref} style={{ background: background.style }} className={[
            "max-w-[520px] w-full rounded-3xl p-8 shadow-soft transition-all duration-300",
            state.format === "portait" ? "aspect-[4/5]" : "aspect-square",
        ].join(" ")}>
            <div className={clsx("flex h-full flex-col", state.position === "center" && "items-center text-center", state.position === "left" && "items-start text-left", state.position === "right" && "items-end text-right")}>
                <h2 className="font-display text-5xl">{state.title}</h2>
                <p className="mt-4 text-lg">{state.message}</p>
                <p className="mt-auto font-semibold">{state.signature}</p>
            </div>
        </div>
    )
}