"""CASE03, strategic extension: two organisations competing for grants, and the Blotto game (F23)."""
import json, itertools
import numpy as np
from scipy.optimize import linprog

# 2x2 grant game: large (10) and small (6) grant; the same choice means sharing, plus 1 unit of cost each
NAGY, KIS, K = 10, 6, 1
A = np.array([[NAGY/2-K, NAGY], [KIS, KIS/2-K]])  # row: us (large, small), column: them (large, small)
B = A.T
# pure equilibria
tiszta = [(i, j) for i in range(2) for j in range(2)
          if A[i, j] >= A[:, j].max() and B[i, j] >= B[i, :].max()]
# mixed: the opponent plays large with probability p; we are indifferent
# A[0,0]p + A[0,1](1-p) = A[1,0]p + A[1,1](1-p)
p = (A[1,1]-A[0,1]) / (A[0,0]-A[0,1]-A[1,0]+A[1,1])
ev = A[0,0]*p + A[0,1]*(1-p)

def eloszt(n, f=3):
    return [c for c in itertools.product(range(n+1), repeat=f) if sum(c) == n]

def blotto(m, n, f=3):
    S, T = eloszt(m, f), eloszt(n, f)
    M = np.zeros((len(S), len(T)))
    for i, s in enumerate(S):
        for j, t in enumerate(T):
            w = sum(a > b for a, b in zip(s, t)); l = sum(a < b for a, b in zip(s, t))
            M[i, j] = 1 if w > l else (-1 if w < l else 0)
    # row player's maximin LP: max v, x>=0, sum x=1, M^T x >= v
    k = len(S)
    c = np.zeros(k+1); c[-1] = -1
    Aub = np.hstack([-M.T, np.ones((len(T), 1))]); bub = np.zeros(len(T))
    Aeq = np.hstack([np.ones((1, k)), np.zeros((1, 1))])
    r = linprog(c, A_ub=Aub, b_ub=bub, A_eq=Aeq, b_eq=[1], bounds=[(0, None)]*k+[(None, None)])
    x = r.x[:k]
    # chance of winning against the opponent's best response: P(win)-P(lose)=v
    tamogatas = sorted([(S[i], round(x[i], 3)) for i in range(k) if x[i] > 1e-6], key=lambda z: -z[1])
    return dict(ertek=round(-r.fun, 4), tamogatas=tamogatas[:8], strategiak=len(S))

res = dict(
    kifizetes_mi=A.tolist(), tiszta_egyensulyok=[["NK"[i]+"NK"[j]] for i, j in tiszta],
    vegyes_p_nagy=round(p, 3), vegyes_vart=round(ev, 2), mindketten_nagy=round(p*p, 3),
    mindketten_kis=round((1-p)**2, 3), utkozes=round(p*p+(1-p)**2, 3),
    blotto={f"{m}v{n}": blotto(m, n) for m, n in [(6, 6), (5, 6), (4, 6), (3, 6)]},
)
# a simple pure best response: against (2,2,2)
S = eloszt(6)
def nyer(s, t):
    w = sum(a > b for a, b in zip(s, t)); l = sum(a < b for a, b in zip(s, t)); return w > l
res["legyoz_222"] = [s for s in S if nyer(s, (2, 2, 2))]
res["legyoz_330"] = [s for s in S if nyer(s, (3, 3, 0))][:6]
# entry game: entrant (enter/stay out), incumbent (fight/accommodate)
res["belepes"] = dict(kimarad=(0, 10), be_alkalmaz=(3, 5), be_harc=(-2, 2), visszagongy="enter, accommodate", fenyegetes_hiteltelen=True)
def esely(m, n, f=3):
    S, T = eloszt(m, f), eloszt(n, f)
    M = np.array([[1 if sum(a>b for a,b in zip(s,t))>sum(a<b for a,b in zip(s,t)) else (.5 if sum(a>b for a,b in zip(s,t))==sum(a<b for a,b in zip(s,t)) else 0) for t in T] for s in S])
    k = len(S); c = np.zeros(k+1); c[-1] = -1
    r = linprog(c, A_ub=np.hstack([-M.T, np.ones((len(T),1))]), b_ub=np.zeros(len(T)), A_eq=np.hstack([np.ones((1,k)), [[0]]]), b_eq=[1], bounds=[(0,None)]*k+[(None,None)])
    x = r.x[:k]
    return dict(ertek=round(-r.fun, 3), feladott_front=round(sum(x[i] for i in range(k) if 0 in S[i]), 3))
res["blotto_10"] = {m: esely(m, 10) for m in (6, 7, 8, 9, 10)}
json.dump(res, open(__file__.replace(".py", ".json").replace("case03_jatek", "case03_jatek_eredmenyek"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(res, ensure_ascii=False, indent=1))
