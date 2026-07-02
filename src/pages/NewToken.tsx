import { Keypair, SystemProgram, Transaction} from "@solana/web3.js"
import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { TOKEN_2022_PROGRAM_ID, getMintLen, createInitializeMetadataPointerInstruction, createInitializeMintInstruction, TYPE_SIZE, LENGTH_SIZE, ExtensionType, MINT_SIZE } from "@solana/spl-token"
import { createInitializeInstruction, pack } from '@solana/spl-token-metadata';
import { useForm } from "react-hook-form"

type FormData = {
    name: string,
    symbol: string,
    supply: string,
    decimal: number,
    imageURL: string
}

export default function NewToken() {
    const {register, handleSubmit, watch, formState: {errors, isSubmitting}} = useForm()
    const {connection} = useConnection()
    const wallet = useWallet()

    async function onSubmit(data: FormData) {
        if (!wallet.publicKey) {
            alert("Wallet not connectetd! For connecting your wallet go to the landing page")
            return
        }

        const {name, symbol, supply, decimal, imageURL} = data
        const mintKeypair = Keypair.generate();

        const metadata = {
            mint: mintKeypair.publicKey,
            name: name,
            symbol: symbol,
            uri: imageURL,
            additionalMetadata : []
        }

        const mintLen = getMintLen([ExtensionType.MetadataPointer])
        const metadataLen = TYPE_SIZE + MINT_SIZE + pack(metadata).length

        const lamports = await connection.getMinimumBalanceForRentExemption(metadataLen + mintLen)

        const tx = new Transaction().add(
            SystemProgram.createAccount({
                fromPubkey: wallet.publicKey,
                newAccountPubkey: mintKeypair.publicKey,
                space: mintLen,
                lamports,
                programId: TOKEN_2022_PROGRAM_ID
            }),
            createInitializeMetadataPointerInstruction(mintKeypair.publicKey, wallet.publicKey, mintKeypair.publicKey, TOKEN_2022_PROGRAM_ID),
            createInitializeMintInstruction(mintKeypair.publicKey, decimal, wallet.publicKey, wallet.publicKey, TOKEN_2022_PROGRAM_ID),
            createInitializeInstruction({
                programId: TOKEN_2022_PROGRAM_ID,
                mint: mintKeypair.publicKey,
                metadata: mintKeypair.publicKey,
                name: metadata.name,
                symbol: metadata.symbol,
                uri: metadata.uri,
                mintAuthority: wallet.publicKey,
                updateAuthority: wallet.publicKey,
            })
        )

        tx.feePayer = wallet.publicKey,
        tx.recentBlockhash = (await connection.getLatestBlockhash()).blockhash
        tx.partialSign(mintKeypair)

        await wallet.sendTransaction(tx, connection)

        alert(`The mint is created at the ${mintKeypair.publicKey.toBase58()}`)
    }

    return (
        <div className="min-h-screen w-full flex justify-center items-center p-4 bg-radial-[at_50%_50%] from-[#0e004e] via-[#000000] to-black">
            <div className="p-[1px] rounded-xl bg-radial-[at_50%_0%] from-sky-300 via-sky-600 to-neutral-950 ">
                <form className="p-4 rounded-xl bg-black text-neutral-400 mask-t-from-95% backdrop-blur-lg" 
                onSubmit={handleSubmit(onSubmit({}))}>
                    <div className="text-[15px] mt-2">
                        Name
                    </div>
                    <input {...register("name")} type="text" className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800  rounded-md  w-90 bg-neutral-950"/>
                    <div className="text-[15px] mt-2">
                        Symbol
                    </div>
                    <input {...register("symbol")} type="text"  className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800 rounded-md w-90"/>
                    <div className="text-[15px] mt-2">
                        Supply
                    </div>
                    <input {...register("supply")} type="text" className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800 rounded-md w-90"/>
                    <div className="text-[15px] mt-2">
                        Decimal
                    </div>
                    <input {...register("decimal")} type="number" className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800 rounded-md w-90"/>
                    <div className="text-[15px] mt-2">
                        Image URL
                    </div>
                    <input {...register("imageURL")} type="text" className="text-xs p-3 h-10 mt-1 mb-2 border border-sky-800 rounded-md w-90"/>
                    <br />
                    <input type="submit" className="mt-2 text-[13px] bg-red-700 hover:bg-red-600 px-4 py-2 align-middle rounded-md cursor-pointer"
                    disabled={isSubmitting} />
                </form>
            </div>
        </div>
    )
}