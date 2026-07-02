import { useForm } from "react-hook-form"

export const TokenForm = () => {
    const {register, handleSubmit, watch, formState: {errors, isSubmitting}} = useForm()

    async function onSubmit() {

    }
    return (
        <div className="p-[1px] rounded-xl bg-radial-[at_50%_0%] from-sky-300 via-sky-600 to-neutral-950 ">
            <form className="p-4 rounded-xl bg-black text-neutral-400 mask-t-from-95% backdrop-blur-lg" 
            onSubmit={handleSubmit(onSubmit)}>
                <div className="text-[15px] mt-2">
                    Name
                </div>
                <input {...register("name")} type="text" className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800  rounded-md  w-90 bg-neutral-950"/>
                <div className="text-[15px] mt-2">
                    Symbol
                </div>
                <input {...register("name")} type="text"  className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800 rounded-md w-90"/>
                <div className="text-[15px] mt-2">
                    Supply
                </div>
                <input {...register("name")} type="text" className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800 rounded-md w-90"/>
                <div className="text-[15px] mt-2">
                    Decimal
                </div>
                <input {...register("name")} type="text" className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800 rounded-md w-90"/>
                <div className="text-[15px] mt-2">
                    Image URL
                </div>
                <input {...register("name")} type="text" className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800 rounded-md w-90"/>
                <br />
                <input type="submit" className="mt-2 text-[13px] bg-red-700 hover:bg-red-600 px-4 py-2 align-middle rounded-md cursor-pointer"
                disabled={isSubmitting} />
            </form>
        </div>
    )
}
