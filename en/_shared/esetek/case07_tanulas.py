"""F25: replicator dynamics (CASE07 rollout strategies) and the diversity prediction theorem (CASE04)."""
import json
import numpy as np

# diversity prediction theorem: number of customers the next day in CASE04
teny = 520.0
becs = np.array([480.0, 545.0, 560.0])
atl = becs.mean()
egyeni = np.mean((becs - teny)**2)
diverz = np.mean((becs - atl)**2)
kozos = (atl - teny)**2
div = dict(teny=teny, becsles=becs.tolist(), atlag=round(atl, 2), egyeni_hiba=round(egyeni, 2),
           diverzitas=round(diverz, 2), kozos_hiba=round(kozos, 2), azonossag_elteres=float(egyeni-diverz-kozos))
# correlated version: everyone errs in the same direction
becs2 = np.array([540.0, 548.0, 556.0])
a2 = becs2.mean()
div["korrelalt"] = dict(becsles=becs2.tolist(), atlag=a2, egyeni_hiba=round(np.mean((becs2-teny)**2), 2),
                        diverzitas=round(np.mean((becs2-a2)**2), 2), kozos_hiba=round((a2-teny)**2, 2))

# replicator: A fast, B gradual, C pilot, D new (0 at the start)
def replikator(lepes=30, valtas=12, eps=0.0, p0=(0.5, 0.3, 0.2, 0.0)):
    p = np.array(p0, float); sor = [p.copy()]; fatl = []
    for t in range(lepes):
        f = np.array([1.0, 1.3, 1.1, 0.9]) if t < valtas else np.array([1.2, 0.9, 1.0, 1.5])
        fb = p @ f; fatl.append(fb)
        p = p * f / fb
        if eps > 0: p = (1-eps)*p + eps/len(p)
        sor.append(p.copy())
    return np.array(sor), fatl

s0, fa0 = replikator()
s1, fa1 = replikator(eps=0.02)
# checking one step: discrete selection identity Δf̄ = Var_p(f)/f̄ (with constant fitness)
p = np.array([0.5, 0.3, 0.2]); f = np.array([1.0, 1.3, 1.1]); fb = p@f
p1 = p*f/fb; var = p@(f-fb)**2
lepes1 = dict(p0=p.tolist(), f=f.tolist(), atlag=round(fb, 4), p1=[round(x, 4) for x in p1],
              uj_atlag=round(p1@f, 4), valtozas=round(p1@f-fb, 5), var_per_atlag=round(var/fb, 5))
res = dict(diverzitas=div, replikator_lepes=lepes1,
           replikator=dict(eps0=[[round(x, 4) for x in r] for r in s0], eps002=[[round(x, 4) for x in r] for r in s1],
                           D_vegen_eps0=round(s0[-1][3], 4), D_vegen_eps002=round(s1[-1][3], 4),
                           B_valtaskor=round(s0[12][1], 4)))
# forgetting curve: R = exp(-t/s); s doubles with every repetition (illustration)
json.dump(res, open(__file__.replace("case07_tanulas.py", "case07_tanulas_eredmenyek.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(div, indent=1)); print(lepes1); print(res["replikator"]["D_vegen_eps0"], res["replikator"]["D_vegen_eps002"], res["replikator"]["B_valtaskor"])
print(s0[[0,6,12,18,24,30]].round(3)); print(s1[[0,6,12,18,24,30]].round(3))
