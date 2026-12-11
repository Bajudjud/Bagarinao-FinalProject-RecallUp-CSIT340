import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import {
  BookOpen,
  LayoutDashboard,
  Layers,
  Play,
  ChartNoAxesColumn,
  LogOut,
  Users,
  Plus,
  Trash2,
  Pencil,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import api from "./api";
const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("recallup_user"));
  } catch {
    return null;
  }
};
function App() {
  const [user, setUser] = useState(getUser());
  const nav = useNavigate();
  function logout() {
    localStorage.clear();
    setUser(null);
    nav("/login");
  }
  function logged() {
    return user ? true : false;
  }
  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/" />
          ) : (
            <Auth
              mode="login"
              onAuth={(u) => {
                setUser(u);
                nav("/");
              }}
            />
          )
        }
      />
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/" />
          ) : (
            <Auth
              mode="register"
              onAuth={(u) => {
                setUser(u);
                nav("/");
              }}
            />
          )
        }
      />
      <Route
        path="/*"
        element={
          user ? (
            <Shell user={user} logout={logout} />
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  );
}
function Auth({ mode, onAuth }) {
  const [form, set] = useState({ name: "", email: "", password: "" });
  const [err, E] = useState("");
  const [busy, B] = useState(false);
  async function submit(e) {
    e.preventDefault();
    E("");
    B(true);
    try {
      const { data } = await api.post("/auth/" + mode, form);
      localStorage.setItem("recallup_token", data.token);
      const u = { name: data.name, email: data.email, role: data.role };
      localStorage.setItem("recallup_user", JSON.stringify(u));
      onAuth(u);
    } catch (x) {
      E(
        x.response?.data?.message ||
          "Unable to authenticate. Check the backend and your details.",
      );
    } finally {
      B(false);
    }
  }
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-white">
      <div className="hidden md:flex bg-[#171B35] text-white p-14 flex-col justify-between">
        <div className="text-2xl font-black">✦ RecallUp</div>
        <div>
          <div className="text-5xl font-bold leading-tight">
            Learn it.
            <br />
            Recall it.
            <br />
            <span className="text-[#A7F3D0]">Master it.</span>
          </div>
          <p className="text-slate-300 mt-5 max-w-sm">
            Your personal question bank with smart randomized practice and
            automatic retries.
          </p>
        </div>
        <p className="text-slate-400 text-sm">
          Study smarter, one question at a time.
        </p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="text-3xl font-black mb-2">✦ RecallUp</div>
          <h1 className="text-2xl font-bold mt-8">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="text-slate-500 mt-2 mb-7">
            {mode === "login"
              ? "Log in to continue studying."
              : "Start building your own reviewer."}
          </p>
          {mode === "register" && (
            <Field
              label="Full name"
              value={form.name}
              onChange={(v) => set({ ...form, name: v })}
            />
          )}
          <Field
            label="Email address"
            type="email"
            value={form.email}
            onChange={(v) => set({ ...form, email: v })}
          />
          <Field
            label="Password"
            type="password"
            value={form.password}
            onChange={(v) => set({ ...form, password: v })}
          />
          {err && <p className="text-red-600 text-sm mb-3">{err}</p>}
          <button
            disabled={busy}
            className="w-full rounded-xl bg-brand text-white p-3 font-semibold"
          >
            {busy
              ? "Please wait..."
              : mode === "login"
                ? "Log in"
                : "Create account"}
          </button>
          <p className="text-sm text-center mt-5 text-slate-500">
            {mode === "login"
              ? "Don't have an account? "
              : "Already registered? "}
            <Link
              className="text-brand font-semibold"
              to={mode === "login" ? "/register" : "/login"}
            >
              {mode === "login" ? "Register" : "Log in"}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
function Field({ label, value, onChange, type = "text", placeholder = "" }) {
  return (
    <label className="block mb-4">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        required
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-brand/30"
      />
    </label>
  );
}
function Shell({ user, logout }) {
  const links = [
    ["Overview", "/", LayoutDashboard],
    ["Question bank", "/questions", Layers],
    ["Study session", "/study", Play],
    ["Reports", "/reports", ChartNoAxesColumn],
    ...(user.role === "ADMIN" ? [["Admin users", "/admin", Users]] : []),
  ];
  return (
    <div className="min-h-screen md:flex w-full overflow-x-hidden">
      <aside className="w-full md:w-64 md:shrink-0 bg-[#171B35] text-white p-5 md:min-h-screen md:sticky md:top-0 md:h-screen">
        <div className="text-2xl font-black mb-9">✦ RecallUp</div>
        <nav className="space-y-2">
          {links.map(([n, p, I]) => (
            <Link
              key={p}
              to={p}
              className="flex gap-3 items-center px-3 py-3 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <I size={18} />
              {n}
            </Link>
          ))}
        </nav>
        <div className="md:absolute md:bottom-6 md:left-5 mt-10">
          <div className="text-sm font-semibold">{user.name}</div>
          <div className="text-xs text-slate-400 mb-3">{user.role}</div>
          <button
            onClick={logout}
            className="flex gap-2 text-sm text-slate-300"
          >
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 min-w-0 w-full p-5 md:p-8 xl:p-10">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/study" element={<Study />} />
          <Route path="/reports" element={<Reports />} />
          <Route
            path="/admin"
            element={user.role === "ADMIN" ? <Admin /> : <Navigate to="/" />}
          />
        </Routes>
      </main>
    </div>
  );
}
function Header({ title, sub, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-slate-500 mt-1">{sub}</p>
      </div>
      {action}
    </div>
  );
}
function Stat({ label, value, icon: Icon }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5">
      <div className="flex justify-between text-slate-500 text-sm">
        {label}
        <Icon size={18} />
      </div>
      <div className="text-3xl font-bold mt-3">{value ?? 0}</div>
    </div>
  );
}
function Dashboard() {
  const [d, S] = useState(null);
  useEffect(() => {
    api
      .get("/dashboard")
      .then((r) => S(r.data))
      .catch(() => {});
  }, []);
  return (
    <>
      <Header
        title="Your study overview"
        sub="A little progress every day adds up."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 w-full">
        <Stat
          label="Questions created"
          value={d?.questionCount}
          icon={BookOpen}
        />
        <Stat label="Categories" value={d?.categoryCount} icon={Layers} />
        <Stat label="Study sessions" value={d?.sessionCount} icon={Play} />
        <Stat
          label="Completed sessions"
          value={d?.completedSessions}
          icon={CheckCircle2}
        />
      </div>
      <div className="mt-7 bg-[#171B35] text-white rounded-3xl p-6 md:p-8 w-full">
        <div className="text-emerald-300 text-sm font-semibold">
          READY WHEN YOU ARE
        </div>
        <h2 className="text-3xl font-bold mt-2">
          Turn your notes into knowledge.
        </h2>
        <p className="text-slate-300 mt-2 max-w-xl">
          Create questions, practice in random order, and revisit anything you
          miss until you get it right.
        </p>
        <Link
          to="/questions"
          className="inline-block bg-white text-[#171B35] rounded-xl px-5 py-3 font-semibold mt-6"
        >
          Build question bank →
        </Link>
      </div>
    </>
  );
}
function Questions() {
  const [cats, C] = useState([]),
    [qs, Q] = useState([]),
    [catName, CN] = useState(""),
    [catDesc, CD] = useState(""),
    [form, F] = useState({
      prompt: "",
      answer: "",
      explanation: "",
      categoryId: "",
    }),
    [editing, ED] = useState(null),
    [msg, M] = useState("");
  async function load() {
    const [a, b] = await Promise.all([
      api.get("/categories"),
      api.get("/questions"),
    ]);
    C(a.data);
    Q(b.data);
  }
  useEffect(() => {
    load().catch(() => {});
  }, []);
  async function addCat(e) {
    e.preventDefault();
    await api.post("/categories", { name: catName, description: catDesc });
    CN("");
    CD("");
    load();
  }
  async function saveQ(e) {
    e.preventDefault();
    if (!form.categoryId) {
      M("Create a category first.");
      return;
    }
    if (editing) await api.put("/questions/" + editing, form);
    else await api.post("/questions", form);
    F({ prompt: "", answer: "", explanation: "", categoryId: "" });
    ED(null);
    M("Question saved.");
    load();
  }
  async function delCat(id) {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await api.delete("/categories/" + id);
      M("Category deleted successfully.");
      await load();
    } catch (error) {
      M(
        error.response?.data?.message ||
          "Unable to delete category. Delete or move its questions first."
      );
    }
  }

  async function delQ(id) {
    if (!window.confirm("Are you sure you want to delete this question?")) {
      return;
    }

    try {
      await api.delete("/questions/" + id);
      Q((previousQuestions) =>
        previousQuestions.filter((question) => question.id !== id)
      );
      M("Question deleted successfully.");
    } catch (error) {
      M(
        error.response?.data?.message ||
          "Unable to delete question. Please try again."
      );
    }
  }
  return (
    <>
      <Header
        title="Question bank"
        sub="Create and organize your own study material."
      />
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,2fr)] gap-5 xl:gap-6 w-full items-start">
        <section className="bg-white border rounded-2xl p-5 h-fit min-w-0 w-full">
          <h2 className="font-bold text-lg mb-4">Create category</h2>
          <form onSubmit={addCat}>
            <Field
              label="Category name"
              value={catName}
              onChange={CN}
              placeholder="e.g. General Mathematics"
            />
            <Field label="Description" value={catDesc} onChange={CD} />
            <button className="bg-brand text-white rounded-xl px-4 py-2">
              Add category
            </button>
          </form>
          <h3 className="font-semibold mt-7 mb-3">Your categories</h3>

            {cats.map(c => (
            <div
                key={c.id}
                className="border-t py-3 flex items-center justify-between gap-3"
            >
                <div>
                <div className="font-medium">{c.name}</div>
                <div className="text-xs text-slate-500">
                    {c.description}
                </div>
                </div>

                <button
                type="button"
                onClick={() => delCat(c.id)}
                title="Delete category"
                className="text-red-500 hover:text-red-700 p-2"
                >
                <Trash2 size={17} />
                </button>
            </div>
            ))}
        </section>
        <section className="bg-white border rounded-2xl p-5 min-w-0 w-full">
          <h2 className="font-bold text-lg mb-4">
            {editing ? "Edit question" : "Add a question"}
          </h2>
          <form onSubmit={saveQ}>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              required
              value={form.categoryId}
              onChange={(e) => F({ ...form, categoryId: e.target.value })}
              className="w-full border rounded-xl p-3 mb-4"
            >
              <option value="">Select category</option>
              {cats.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <label className="block text-sm font-medium">Question</label>
            <textarea
              required
              value={form.prompt}
              onChange={(e) => F({ ...form, prompt: e.target.value })}
              className="w-full border rounded-xl p-3 mt-1 mb-3"
              rows="2"
            />
            <label className="block text-sm font-medium">
              Correct answer(s)
            </label>
            <textarea
              required
              value={form.answer}
              onChange={(e) => F({ ...form, answer: e.target.value })}
              placeholder="For alternatives, separate with ||"
              className="w-full border rounded-xl p-3 mt-1 mb-3"
              rows="2"
            />
            <label className="block text-sm font-medium">
              Explanation (optional)
            </label>
            <textarea
              value={form.explanation}
              onChange={(e) => F({ ...form, explanation: e.target.value })}
              className="w-full border rounded-xl p-3 mt-1 mb-3"
              rows="2"
            />
            <div className="flex gap-2">
              <button className="bg-brand text-white rounded-xl px-4 py-2">
                {editing ? "Update question" : "Save question"}
              </button>
              {editing && (
                <button
                  type="button"
                  onClick={() => {
                    ED(null);
                    F({
                      prompt: "",
                      answer: "",
                      explanation: "",
                      categoryId: "",
                    });
                  }}
                  className="border rounded-xl px-4"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
          {msg && <p className="text-green-700 text-sm mt-3">{msg}</p>}
          <h3 className="font-semibold mt-8 mb-3">
            Saved questions ({qs.length})
          </h3>
          <div className="space-y-2">
            {qs.map((q) => (
              <div
                key={q.id}
                className="border rounded-xl p-3 flex justify-between gap-3"
              >
                <div>
                  <div className="font-medium">{q.prompt}</div>
                  <div className="text-xs text-slate-500 mt-1">
                    Answer: {q.answer}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      ED(q.id);
                      F({
                        prompt: q.prompt,
                        answer: q.answer,
                        explanation: q.explanation || "",
                        categoryId: String(q.category.id),
                      });
                    }}
                    className="text-slate-500"
                  >
                    <Pencil size={17} />
                  </button>
                  <button onClick={() => delQ(q.id)} className="text-red-500">
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
function Study() {
  const [cats, C] = useState([]),
    [cat, SC] = useState(""),
    [session, SS] = useState(null),
    [question, SQ] = useState(null),
    [answer, A] = useState(""),
    [feedback, FB] = useState(null),
    [busy, B] = useState(false),
    [done, D] = useState(false);
  useEffect(() => {
    api
      .get("/categories")
      .then((r) => C(r.data))
      .catch(() => {});
  }, []);
  async function start() {
    try {
      const { data } = await api.post("/study/start", {
        categoryId: cat ? Number(cat) : null,
      });
      SS(data.sessionId);
      SQ(data.question);
      A("");
      FB(null);
      D(false);
    } catch (e) {
      alert(
        e.response?.data?.message || "Could not start. Add questions first.",
      );
    }
  }
  async function submit(e) {
    e.preventDefault();
    B(true);
    try {
      const { data } = await api.post(`/study/${session}/answer`, {
        questionId: question.id,
        answer,
      });
      FB(data);
      A("");
      if (data.completed) {
        D(true);
        SQ(null);
      } else SQ(data.question);
    } catch (e) {
      alert(e.response?.data?.message || "Unable to submit answer");
    } finally {
      B(false);
    }
  }
  return (
    <>
      <Header
        title="Study session"
        sub="Randomized practice with automatic retries."
      />
      <div className="w-full max-w-4xl mx-auto">
        {!session || done ? (
          <div className="bg-white border rounded-3xl p-8 text-center w-full">
            <div className="mx-auto bg-emerald-50 text-emerald-700 rounded-2xl w-14 h-14 grid place-items-center">
              <BookOpen />
            </div>
            <h2 className="text-2xl font-bold mt-4">
              {done ? "Session mastered!" : "Ready to practice?"}
            </h2>
            <p className="text-slate-500 mt-2">
              {done
                ? "You answered every question correctly. Great work!"
                : "Choose a category or practice all your questions. Missed questions will return later in the queue."}
            </p>
            <select
              value={cat}
              onChange={(e) => SC(e.target.value)}
              className="border rounded-xl p-3 w-full mt-6"
            >
              <option value="">All categories</option>
              {cats.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <button
              onClick={start}
              className="w-full mt-3 bg-brand text-white rounded-xl p-3 font-semibold"
            >
              {done ? "Start another session" : "Start randomized review"}
            </button>
          </div>
        ) : (
          <div className="bg-white border rounded-3xl p-7">
            <div className="flex justify-between text-sm text-slate-500">
              <span>Session #{session}</span>
              <span>{feedback?.remaining ?? "—"} remaining in queue</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full mt-3 mb-7 overflow-hidden">
              <div
                className="h-full bg-brand"
                style={{
                  width: `${feedback ? 100 * (1 - feedback.remaining / (feedback.remaining + 1)) : 5}%`,
                }}
              />
            </div>
            <div className="text-xs font-bold tracking-widest text-brand mb-3">
              YOUR QUESTION
            </div>
            <h2 className="text-2xl font-bold leading-snug">
              {question?.prompt}
            </h2>
            <form onSubmit={submit} className="mt-7">
              <textarea
                autoFocus
                required
                value={answer}
                onChange={(e) => A(e.target.value)}
                placeholder="Type your answer here..."
                rows="3"
                className="w-full border rounded-2xl p-4 focus:ring-2 focus:ring-brand/30 outline-none"
              />
              <button
                disabled={busy}
                className="w-full mt-3 bg-brand text-white rounded-xl p-3 font-semibold"
              >
                {busy ? "Checking..." : "Submit answer"}
              </button>
            </form>
            {feedback && (
              <div
                className={`mt-5 p-4 rounded-2xl ${feedback.correct ? "bg-emerald-50" : "bg-rose-50"}`}
              >
                <div
                  className={`font-bold flex items-center gap-2 ${feedback.correct ? "text-emerald-700" : "text-rose-700"}`}
                >
                  {feedback.correct ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <RotateCcw size={18} />
                  )}{" "}
                  {feedback.correct
                    ? "Correct!"
                    : "Not quite — this question returns to your queue."}
                </div>
                <p className="text-sm mt-2">
                  Correct answer: <b>{feedback.correctAnswer}</b>
                </p>
                {feedback.explanation && (
                  <p className="text-sm mt-1">{feedback.explanation}</p>
                )}
                <p className="text-xs mt-2 text-slate-500">
                  Next question loads automatically. Keep going!
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
function Reports() {
  const [r, S] = useState([]);
  useEffect(() => {
    api
      .get("/reports")
      .then((x) => S(x.data))
      .catch(() => {});
  }, []);
  return (
    <>
      <Header
        title="Study reports"
        sub="Review your practice history and accuracy."
      />
      <div className="bg-white border rounded-2xl overflow-hidden w-full">
        <div className="p-5 font-bold">Session history</div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                {[
                  "Date",
                  "Status",
                  "Questions",
                  "Correct attempts",
                  "Wrong attempts",
                  "Accuracy",
                ].map((x) => (
                  <th className="p-4" key={x}>
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {r.map((x) => (
                <tr key={x.id} className="border-t">
                  <td className="p-4">
                    {new Date(x.startedAt).toLocaleString()}
                  </td>
                  <td className="p-4">
                    {x.completed ? "Completed" : "In progress"}
                  </td>
                  <td className="p-4">{x.totalQuestions}</td>
                  <td className="p-4 text-emerald-700">{x.correctAttempts}</td>
                  <td className="p-4 text-rose-600">{x.wrongAttempts}</td>
                  <td className="p-4 font-semibold">{x.accuracy}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!r.length && (
          <p className="p-8 text-center text-slate-500">
            No sessions yet. Start studying to see your reports.
          </p>
        )}
      </div>
    </>
  );
}
function Admin() {
  const [u, U] = useState([]);
  async function load() {
    const { data } = await api.get("/admin/users");
    U(data);
  }
  useEffect(() => {
    load().catch(() => {});
  }, []);
  async function toggle(x) {
    await api.patch(`/admin/users/${x.id}/active`, { active: !x.active });
    load();
  }
  return (
    <>
      <Header title="Admin dashboard" sub="Manage RecallUp accounts." />
      <div className="bg-white border rounded-2xl overflow-hidden w-full">
        <div className="p-5 font-bold">Registered users ({u.length})</div>
        {u.map((x) => (
          <div
            key={x.id}
            className="border-t p-4 flex items-center justify-between gap-3"
          >
            <div>
              <div className="font-semibold">
                {x.name}{" "}
                <span className="text-xs text-slate-400">· {x.role}</span>
              </div>
              <div className="text-sm text-slate-500">{x.email}</div>
            </div>
            <button
              onClick={() => toggle(x)}
              className={`text-sm rounded-lg px-3 py-2 ${x.active ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"}`}
            >
              {x.active ? "Deactivate" : "Activate"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
export default App;
