import { useState } from 'react'
import { supabase } from './supabaseClient'

export default function SignUp() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSignUp = async (e) => {
    e.preventDefault()
    
    // Supabaseの機能でユーザー作成
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    })

    if (error) {
      setMessage('エラーが発生しました: ' + error.message)
    } else {
      setMessage('登録完了！ログイン画面へ移動してください。')
      // ここでログイン画面へリダイレクトさせてもOK
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h2>新規アカウント作成</h2>
      <form onSubmit={handleSignUp}>
        <div>
          <label>メールアドレス</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />
        </div>
        <div>
          <label>パスワード</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', marginBottom: '20px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px' }}>登録する</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  )
}