export default function AlertBadge({ level }) {
    if (!level) return null;

    return (
        <span className="inline-flex items-center border border-ink bg-paper px-2 py-0.5 text-xs font-mono tracking-wider uppercase whitespace-nowrap">
            {level.toUpperCase()}
        </span>
    );
}
