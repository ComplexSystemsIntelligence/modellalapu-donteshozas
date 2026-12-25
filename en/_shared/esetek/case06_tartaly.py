"""CASE06 – the shared reservoir of the industrial park: stock balance, rules of use, incentives (F24)."""
import json
import numpy as np

CAP, S0, N, HET = 120.0, 80.0, 5, 26
BEFOLY = np.array([16.0]*8 + [5.0]*10 + [16.0]*8)  # weekly inflow from rainfall; weeks 9–18 are dry
ALAP, TOBB = 2.0, 2.0          # per user per week: basic demand (2) + extra use (max 2)
ERT_ALAP, ERT_TOBB, HIANY = 3.0, 1.0, 4.0   # unit value (per thousand m³); replacing missing basic demand from the utility

def futtat(szabaly, kusz=70.0, csalo=0):
    S = S0; sor = [S]; haszon = 0.0; hiany = 0.0; tulfolyas = 0.0; kivet_ossz = 0.0; ures_het = 0
    for t in range(HET):
        if szabaly == "szabad":
            igeny = N*(ALAP+TOBB)
        elif szabaly == "kvota":            # below the threshold only the basic demand may be withdrawn
            igeny = (N*ALAP + csalo*TOBB) if S < kusz else N*(ALAP+TOBB)
        elif szabaly == "merev":            # permanent limit: always the basic demand only
            igeny = N*ALAP
        kivet = min(igeny, S)
        alap_kap = min(kivet, N*ALAP); tobb_kap = kivet - alap_kap
        hiany_t = N*ALAP - alap_kap
        haszon += ERT_ALAP*alap_kap + ERT_TOBB*tobb_kap - HIANY*hiany_t
        hiany += hiany_t; kivet_ossz += kivet; ures_het += hiany_t > 0
        S = S - kivet + BEFOLY[t]
        if S > CAP: tulfolyas += S - CAP; S = CAP
        sor.append(S)
    merleg = S0 + BEFOLY.sum() - kivet_ossz - tulfolyas - S
    return dict(keszlet=[round(x, 1) for x in sor], haszon=round(haszon, 1), hiany=round(hiany, 1),
                hianyos_het=int(ures_het), kivet=round(kivet_ossz, 1), tulfolyas=round(tulfolyas, 1),
                zaro=round(S, 1), min=round(min(sor), 1), merleg_hiba=round(merleg, 9))

if __name__ == "__main__":
    res = {"param": dict(CAP=CAP, S0=S0, N=N, HET=HET, beaaramlas=BEFOLY.tolist())}
    res["szabad"] = futtat("szabad"); res["kvota"] = futtat("kvota"); res["merev"] = futtat("merev")
    res["kvota_1csalo"] = futtat("kvota", csalo=1)
    # individual incentive in the quota system: the extra gain of one cheater vs. the common loss (shortage shared equally)
    k0, k1 = res["kvota"], res["kvota_1csalo"]
    tobblet_het = sum(1 for x in k0["keszlet"][:-1] if x < 70)
    def egyeni(csalo):
        """Benefit per user under the quota with a threshold of 70; any shortage is shared equally."""
        S = S0; h = np.zeros(N)
        for t in range(HET):
            ig = np.full(N, ALAP + (TOBB if S >= 70 else 0.0))
            if csalo and S < 70: ig[0] = ALAP + TOBB
            kiv = min(ig.sum(), S)
            if kiv < ig.sum():                     # shortage: everyone's basic demand is cut in proportion
                kap = np.full(N, kiv / N)
            else:
                kap = ig
            alap = np.minimum(kap, ALAP); tobb = kap - alap
            h += ERT_ALAP*alap + ERT_TOBB*tobb - HIANY*(ALAP - alap)
            S = min(CAP, S - kiv + BEFOLY[t])
        return h
    h0, h1 = egyeni(False), egyeni(True)
    res["osztonzo"] = dict(kovetok_alap=round(h0[1], 1), csalo=round(h1[0], 1), kovetok_csaloval=round(h1[1], 1),
                           osszes_alap=round(h0.sum(), 1), osszes_csaloval=round(h1.sum(), 1))

    # prisoner's dilemma (donation game) b=3, c=1
    b, c = 3.0, 1.0
    T, R, P, S_ = b, b-c, 0.0, -c
    res["fogoly"] = dict(T=T, R=R, P=P, S=S_, feltetel=T > R > P > S_ and 2*R > T+S_,
                         delta_kuszob=round((T-R)/(T-P), 3), c_per_b=round(c/b, 3))
    # public good: n=5, endowment 10, multiplier 2
    n, e, r = 5, 10.0, 2.0
    res["kozjoszag"] = dict(mpcr=r/n, mind_ad=r*n*e/n, senki=e, egy_potyazo=round(e + r*(n-1)*e/n, 1), adakozo_ha_mas_nem=round(r*e/n, 1))
    # public project: pump, cost 60; valuations
    for nev, v in {"a": [30, 25, 20], "b": [30, 25, 10]}.items():
        eq = 60/3
        res["kozprojekt_"+nev] = dict(ertekek=v, osszeg=sum(v), hatekony=sum(v) >= 60, egyenlo_resz=eq,
                                       reszvetel=[x >= eq for x in v],
                                       aranyos=[round(60*x/sum(v), 1) for x in v])
    # second-price auction: valuations 70, 55, 40
    res["aukcio"] = dict(ertekek=[70, 55, 40], gyoztes_fizet=55, nyereseg=15)
    json.dump(res, open(__file__.replace(".py", "_eredmenyek.json"), "w"), ensure_ascii=False, indent=1)
    for k in ("szabad", "kvota", "merev", "kvota_1csalo"):
        d = res[k]; print(k, {x: d[x] for x in d if x != "keszlet"})
    print(res["osztonzo"]); print(res["fogoly"], res["kozjoszag"], res["kozprojekt_a"], res["kozprojekt_b"], sep="\n")
