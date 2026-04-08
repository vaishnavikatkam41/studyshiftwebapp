import { useState } from 'react'
import { Send, CheckCircle, MessageSquare } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function StudentFeedback() {
  const { feedback, sendFeedback, currentUser } = useAppContext()
  const [message, setMessage] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [submitError, setSubmitError] = useState('')

  const myFeedback = feedback.filter(
    f => f.from === currentUser || f.to === currentUser
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return
    setSubmitError('')
    try {
      await sendFeedback('admin', message.trim())
      setMessage('')
      setSuccessMsg('Feedback sent to Admin successfully!')
      setTimeout(() => setSuccessMsg(''), 3000)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to send feedback')
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Feedback</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Send messages to administrators and view conversation history.
        </p>
      </div>

      {successMsg && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-success/10 px-4 py-3 text-sm font-medium text-success">
          <CheckCircle size={16} />
          {successMsg}
        </div>
      )}

      {submitError && <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{submitError}</div>}

      {/* Chat-style conversation */}
      <div className="mb-6 rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border px-6 py-4">
          <h2 className="text-sm font-semibold text-card-foreground">Conversation History</h2>
        </div>
        <div className="flex max-h-96 flex-col gap-3 overflow-y-auto p-6">
          {myFeedback.length === 0 ? (
            <div className="py-8 text-center">
              <MessageSquare size={32} className="mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">No messages yet. Start a conversation below.</p>
            </div>
          ) : (
            myFeedback.map(f => {
              const isMe = f.from === currentUser
              return (
                <div
                  key={f.id}
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] rounded-xl px-4 py-3 ${
                      isMe
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    <p className="text-sm">{f.message}</p>
                    <p className={`mt-1 text-[10px] ${isMe ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      {f.from} ({f.fromRole}) &middot; {new Date(f.sentAt).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>

      {/* Send form */}
      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Type your message to Admin..."
          className="flex-1 rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <button
          type="submit"
          disabled={!message.trim()}
          className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={16} />
          Send
        </button>
      </form>
    </div>
  )
}
