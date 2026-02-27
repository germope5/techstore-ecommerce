export default function Skeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse bg-white rounded-2xl h-[420px] p-6 shadow-sm flex flex-col">
                    <div className="bg-gray-100 h-48 rounded-xl mb-6 w-full object-cover"></div>
                    <div className="flex-1 flex flex-col">
                        <div className="h-4 bg-gray-200 rounded-md w-1/4 mb-3"></div>
                        <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-4"></div>
                        <div className="h-4 bg-gray-100 rounded-md w-full mb-2"></div>
                        <div className="h-4 bg-gray-100 rounded-md w-5/6 mb-8"></div>
                        <div className="mt-auto flex justify-between items-center">
                            <div className="h-8 bg-gray-200 rounded-md w-1/3"></div>
                            <div className="h-10 bg-indigo-100 rounded-xl w-24"></div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
