export default function Home() {
    async function serverAction(formData:FormData) {
        'use server'
        console.log('Server action called')
    }

    return (
    <form action={serverAction}>
      <h1>Vulnerable RSC Test Server</h1>
      <button type="submit">Test</button>
    </form>
    )
}