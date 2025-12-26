import Snowfall from "react-snowfall";


export function SnowBackground() {
    return (
        <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,#ffffff_0%,#fff7ed_35%,#e0f2fe_75%,#ecfdf5_100%)]" />
            <div className="absolute inset-0 opacity-[0.08] bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22%3E%3Cpath d=%22M0 39h40v1H0z%22 fill=%22000%22/%3E%3C/svg%3E')]" />
            <Snowfall snowflakeCount={180} speed={[0.2, 0.8]} wind={[-0.2, 0.2]} radius={[10.5, 3.2]}/>
        </div>
    )
}
