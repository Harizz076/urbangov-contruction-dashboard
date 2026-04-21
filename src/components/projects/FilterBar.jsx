export default function FilterBar({ filters, setFilters, agencies }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="border border-ink bg-paper p-4 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
                <label className="block font-mono text-xs mb-1" htmlFor="search">SEARCH</label>
                <input
                    id="search"
                    name="search"
                    type="text"
                    value={filters.search}
                    onChange={handleChange}
                    className="w-full border border-ink bg-paper px-3 py-1 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ink"
                    placeholder="id, title, region..."
                />
            </div>
            <div>
                <label className="block font-mono text-xs mb-1" htmlFor="agencyId">AGENCY</label>
                <select
                    id="agencyId"
                    name="agencyId"
                    value={filters.agencyId}
                    onChange={handleChange}
                    className="w-full border border-ink bg-paper px-3 py-1.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ink rounded-none bg-transparent"
                >
                    <option value="">All Agencies</option>
                    {agencies.map(a => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                </select>
            </div>
            <div>
                <label className="block font-mono text-xs mb-1" htmlFor="status">STATUS</label>
                <select
                    id="status"
                    name="status"
                    value={filters.status}
                    onChange={handleChange}
                    className="w-full border border-ink bg-paper px-3 py-1.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ink rounded-none bg-transparent"
                >
                    <option value="all">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="delayed">Delayed</option>
                    <option value="completed">Completed</option>
                </select>
            </div>
            <div>
                <label className="block font-mono text-xs mb-1">DATE RANGE (START &rarr; END)</label>
                <div className="flex gap-2">
                    <input
                        type="date"
                        name="startDate"
                        value={filters.startDate}
                        onChange={handleChange}
                        className="w-full border border-ink bg-paper px-2 py-1 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ink"
                    />
                    <input
                        type="date"
                        name="endDate"
                        value={filters.endDate}
                        onChange={handleChange}
                        className="w-full border border-ink bg-paper px-2 py-1 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ink"
                    />
                </div>
            </div>
        </div>
    );
}
