// Code showcases. Shape: {id, title, file, tagline, points: [3], output: [lines], code}
// Inside `code`, write a backslash as \\, a backtick as \` and "${" as "\${".
window.SAMPLES = [
  {
    id: "rate-limiter",
    title: "Remote rate limiter",
    file: "RateLimiter.luau",
    tagline: "A small token bucket that stops remote spam.",
    points: ["One bucket per player", "Refills over time", "Cleans up when players leave"],
    output: ["RateLimiter ready", "Player1 allowed 10 calls", "Player1 blocked: too many requests"],
    code: `--!strict
local Players = game:GetService("Players")

local CAPACITY, REFILL = 10, 5
type Bucket = { tokens: number, last: number }
local buckets: { [Player]: Bucket } = {}

local function allow(player: Player): boolean
\tlocal now = os.clock()
\tlocal b = buckets[player] or { tokens = CAPACITY, last = now }
\tb.tokens = math.min(CAPACITY, b.tokens + (now - b.last) * REFILL)
\tb.last = now
\tbuckets[player] = b
\tif b.tokens < 1 then
\t\twarn(\`{player.Name} blocked: too many requests\`)
\t\treturn false
\tend
\tb.tokens -= 1
\treturn true
end

Players.PlayerRemoving:Connect(function(player)
\tbuckets[player] = nil
end)

return allow`,
  },
  {
    id: "safe-save",
    title: "Safe data saving",
    file: "SaveData.luau",
    tagline: "DataStore writes that retry instead of losing progress.",
    points: ["Uses UpdateAsync", "Exponential backoff", "Reports failure to the caller"],
    output: ["Saving 1234", "Attempt 1 failed, retrying", "Saved 1234"],
    code: `--!strict
local DataStoreService = game:GetService("DataStoreService")
local store = DataStoreService:GetDataStore("PlayerData")

local MAX_ATTEMPTS = 4

--[[
\tWrites data for one user.
\tReturns false if every attempt failed.
]]
local function save(userId: number, data: { [string]: any }): boolean
\tfor attempt = 1, MAX_ATTEMPTS do
\t\tlocal ok, err = pcall(function()
\t\t\tstore:UpdateAsync(tostring(userId), function()
\t\t\t\treturn data
\t\t\tend)
\t\tend)
\t\tif ok then
\t\t\treturn true
\t\tend
\t\twarn("Save failed:", err)
\t\ttask.wait(2 ^ attempt)
\tend
\treturn false
end

return save`,
  },
];
