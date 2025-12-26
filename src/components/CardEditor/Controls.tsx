import type { CardState } from "../../types/type-all";
import { backgrounds } from "../../another/backgrounds";
interface Props {
  state: CardState;
  onChange: (state: CardState) => void;
}
export function Controls({state, onChange}: Props) {
    return (
        <div className="space-y-5">
            <div>
                <label className="text-sm font-bold text-slate-800">Заголовок</label>
                <input type="text" value={state.title} onChange={(e) => onChange({...state, title: e.target.value})}
                className="mt-2 w-full rounded-xl bg-white/70 px-3 py-2 shadow-soft backdrop-blur-md"
                />
            </div>
        
            <div>
                <label className="text-sm font-bold text-slate-800">Текст Открытки</label>
                <textarea value={state.message} className="mt-2 w-full min-h-[120px] rounded-xl bg-white/70 px-3 py-2 shadow-soft backdrop-blur-md" onChange={(e) => onChange({...state, message: e.target.value})}
                />
            </div>

            <div>
                <label className="text-sm font-bold text-slate-800">Подпись</label>
                <input value={state.signature} className="mt-2 w-full rounded-xl bg-white/70 px-3 py-2 shadow-soft backdrop-blur-md" onChange={(e) => onChange({...state, signature: e.target.value})}/>
            </div>
            <div>
                <div className="text-sm font-bold text-slate-800 mb-2">
                    Фон открытки
                </div>
                <div className="grid grid-cols-3 gap-3">
                    {backgrounds.map((bg) => (
                        <button key={bg.id} type="button" onClick={() => onChange({...state, backgroundId: bg.id})} style={{ background: bg.style }} title={bg.name} className={[
                        "aspect-[4/3] rounded-xl ring-2 transition",
                        state.backgroundId === bg.id
                        ? "ring-santa-400" : "ring-white/40 hover:ring-white/70",].join(" ")}/>
                    ))}
                </div>
            </div>
            <div>
                <div className="text-sm font-bold text-slate-800 mb-2">
                    Формат открытки
                </div>
                <div className="flex gap-2">
                    {(["portait", "square"] as const).map((format) => (
                        <button key={format} type="button" onClick={() => onChange({...state, format})} className={[
                        "rounded-full px-3 py-1 text-sm font-semibold transition",
                        "ring-1 ring-white/40 backdrop-blur-md",
                        state.format === format
                            ? "bg-white/80 text-slate-900"
                            : "bg-white/40 text-slate-700 hover:bg-white/60",
                        ].join(" ")}>{format === 'portait' ? '4:5 (Stories)' : '1:1 (Square)'}</button>
                    ))}
                </div>
            </div>
        </div>
    )
}
