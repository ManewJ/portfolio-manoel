// Selo do status do projeto: verde para "Implementado", âmbar para "Em andamento".
// Usado nos cards e na página de detalhe, por isso fica em um só lugar.
export function SeloStatus({ status }) {
  return (
    <span
      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
        status === 'Implementado'
          ? 'bg-green-500/10 text-green-800 dark:text-green-400 border border-green-500/30'
          : 'bg-amber-500/10 text-amber-800 dark:text-amber-400 border border-amber-500/30'
      }`}
    >
      {status}
    </span>
  )
}
