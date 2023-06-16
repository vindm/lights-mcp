type Callback<T> = (err: Error|undefined|null, result: T|undefined|null) => void
export function cbWrapper<T>(func: (cb: Callback<T>) => void): Promise<T> {
    return new Promise((resolve, reject) => {
        func((err, result) => {
            if (err) {
                reject(err)
            } else {
                resolve(result as T)
            }
        })
    })
}