/* ค่าตั้งต้น (เดิมส่งจาก Code.gs ผ่าน <?!= bootJson ?>) — ต้องตรงกับ APP / ST / ROLE_LABEL ใน Code.gs */
const BOOT = {
  app: {
    name: 'ระบบใบส่งของ', shortName: 'EM ใบส่งของ', subtitle: 'ไลฟ์ส มูฟวิ่ง · Delivery Note',
    units: ['EACH', 'ชิ้น', 'ชุด', 'คู่', 'กล่อง', 'แพ็ค'],
    status: { DRAFT: 'ร่าง', SENT: 'ส่งแล้ว', RECEIVED: 'รับแล้ว', CANCELLED: 'ยกเลิก' },
    roles: { admin: 'ผู้ดูแล', staff: 'พนักงาน' }
  }
};
/* ======================= STATE ======================= */
const A = BOOT.app, ST = A.status, ROLES = A.roles;
const LOGO_EM = 'data:image/webp;base64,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', LOGO_LM = 'data:image/webp;base64,UklGRrAyAABXRUJQVlA4WAoAAAAQAAAA7wAAOAAAQUxQSGMZAAAB8IZtu2sp0badY4y5UlFFFTkUlOQcmyQgQoOWSFIEGjFnxdQ2sbHNuc0J25wFu82pgzkB5kAGQXLOoarWmmOM6/wx51rYPDx3/42ICcB/XaNzHZ1Mn3DO2eMfZS6X2/3zR7/XCv+rKgB6wpRX33zHkuQPcu3JE8aPrY+oMUapGK3+VwhKEKSbPrnpIMkaN/vCMQ0vKAUAnUql0gBgTKAQTZj/BUxdUzn462076Un5R9Nz+wNAo5MnfLh34+bNG3a8POrkHgC0Qq3xdYHE//m0QbMJT60gKVz7r7NSwMAm3e6cu4AF750zd4SBST/6+bijkAz+T6cSwMT5VWRIrpvRqQxIDbrn31tIWusl1ltL8sCTtdKZzLnzl12TSurfQBtjdGHaGKNilClQx2lToII2xihAm8IDdcRSAVrNIiUXcv0NzaDR7NJFO0m60LFgH4bC1Stvq4dR5HMZFRySxqGqAPkNCtYATAKFao1Yjf9PauC4DfQ2pJ/XGgr60oUkvRfmF/HOk6QIWdUV+nLHZ2tPgC5MoX7blm0aQOUxQEWrlm1TgFYoa9MqfwWgFdCobav8STRu3bJdGVDRqtCWbR7rD3NEyiTxRBWdWO47qwxG9ZtDWhHGi/e7D9gcydCTpFg3v9wkLibntNSqIK1bz1+/esOTCOKUqbh9zdpfN/RDEkVjFqxfuy5+zZrzgeTvp8zfsHZd7K9rr+mycv3qTZNx8Zo16wpdy0dTWh15lKk99jl6L5b/aJEMUOf5nbSOBcu9w/p0v3vBYub1XACtl3jORqIQpTKfUsgXkIgzegpJ4bEK3b7NskDhF5lZS3az4NxOkj93e114iHZjcxxZlAJgcOJntOIoTweqTLV+g5JzEiP0Tnau3Z59KgmgdMYaSoTOjQPGeHvwWJgCDCYdsD50b+TRqnS5WG9z/dB3I72z8c5bnt6BFOttrBN3cB+d5Qe303pxNr8Ps7elNY64GqeHdPRcX6lUCpevp/ekkwitC/2y3m07dEprQGOsc3H8pFSVfSpuw2Cl8gXqVuYovAomRsH8TJ/jnMygzbQU0jvnLLM1n7d731sh6Z3zjpbzO35Dt2TpHicUiota0nOB0upIolBejrRJL2GOzq3pjoRB3a103v/y0st0pN1TNfL440Y1QrSkCxq+532MuP3jTepJX8XbYfIZ3E8rXJlAfKrZZd6LDa/H08yRsuztscNPHDVsLtnjXIakr77r9yOHjxh6M/c8jsvCqkFv0VG48tThI4YPH/X7uT9X7ZiNAEdSjb79EiWlL9NRPCcimcDwT0PruLsH+ux0ln8f+FkGALTWSh81pPECOsZbvlULg/aFcoPOp3GN8ww5CSau/g3303quKZkZOgrXJxHbaOas6etCoedCJAHgtPX9YZLb30suECeytj3yNvjkJGgcWTVQlJlDR3HbbylLaJT9xFD4aqeiJJ5lNa9C06Q2RgEwQK8FtFLA2xkM2uP9xnKoOIOFdAztqXlU0OLlyLr093R0fGLEKWPHnjJm0qv98BZDkqxZtOzP499fuHVxS2VwyvGVVVbE775+zLixY8eOHTe6ZFIDpY4oSqF+suhMsaTjbdABzp1ns9z/TAZQuvg1uq9awiCqEuj3n/20zG/5VgaD94njgzAxASp3eqHjhXkM2tHR8yF8REcy68V773O8pyND5hfSy1RlFNQMWkad+KidOwAGR1SD684sesWFpOdbtYAkHmMNtw1BSQZIB6Vvkj+0gFZGa6DvOpJeanxB/XbTyjd5kphGSx54oqvSea4UT8tTu24UT4q3obWh9fz2QYqQ3tlcLszmcjn+EQYJ1X8DrXU+tLmcdc6F3Hi00kcQlcLEnQN711Aosr8XKpob87wPf+2L4LZTgJFdUGtilme1TykAZf3nkt/8yP1P76DEvZfGqVXe8os8CVxEJ77mJASIKtVmNT1Df9ZkhqRn3qUvXu15iNVPHmUUADR/jJaFVnMGzBEEOMFd1mTubhFa/4BSF16OG1jD6UijJA2kA430JX8adCzKuraqeNdz6+PJ0tdIYayVuYnke7SO8/IEehadODvTBDoa4LzdVjy3t54mluTOX35dvXr16hWdkPqYjsKFM6+46JnVV0y+/HjEB+kRM855Yd2qtd8+tU5Ihu7SI4hSTWbsWZMenBOhcHcf6KKizqsdXysPFPIqoCTd4bJ/7v5pFauf6gGg5K//yMaIPzgCqVcL0mj+C73Ijq6IV+iwmt7z2vqr6L181adJ8/Ly8vKmGVwqjnR8FAAaAoBREaPb9wbQpGGdBB6mE+Y49chhtK7YzfPwKS3pw+fGFasA42kX1ULBurjO3zYymjsPaF+qFFodZCik59qeGLzHiuP8fG23RWou6dCzW7du3bqnGi2gp2eX7nsojrMRIF4ftdx50tn7O/St16BvM4VYBeh2PXt0695iymnHrKGj58cttTpSQGNMzf7fVYZeKNw1NJOEDl7xPBsVxQWoRL2nyHlTql3uCiTMiAoEuuNuS5LO3qPTr9NR/IXQcRWr6UnaXBit6VK6jt7ys8w93pL7R5mEjoXBLFpGq8MFK8Old06CATSK/vR8WJMLXUiGJCXcfzwCHCHTleixmq/iAYakcNsQBAq1q/m5VqPaQuXRuJo188b2qaHUVQrRAPdz3hZ6VlXA5ISk6xwHgxuZFREv3nvvXJsB27zPyk1j5tE6v1kjv9YNVjHnxTvxpHf8NxJQpv7rpHjvvTjnvbeWH6UDHCmT/fEAt4868U5a0nN5sVIKJfvdhVobjXiV0H02++2Vl23j3vkNoWAUYDD46an7XY7TENyS8xTZ2iVPoM4ghfkPlD3AHC2n/oEhyaXpAqDRcTkpJOk8yfuQgMEgVofMLyRvaKf1EUOh+3pZ17Thl+IiXycUgOQ7vAwGBX9FHx4kf2w/shnyKlUyn86HQzGKIgx5hwoQrxOXL9izY1d0595Ph+GevVt37HzE4O/c+elDHaELgEHXW/+zd8euXbv27Nqz8PYMAIOjd23fvSvvzr0v3nc+oHHEDPBX73fW70xH0vEWaEDjnC/KjYpTAeqOuIEU8tNXd0yc0QVaxaRwEbP8z/NnNJ0nnuKqLoDOA4XaA/r0i/YdeFIJWhzTt29fAwyc1acuDlUD9Y7p269f3wFHD2gGhWjxgH4F9h1kAKVxiEr9v6OUfo1+YYs+ToQULk4AUPqG8UggqgINM5Kc+Td3/VOV+h+2H5KI6jRG7stydfd29aYwJJ3/pmHDVEMVhwAFptOIVYiqhFKmIKgECgwQ1QqF64TBYan14aHVWJvli0NPPxDxXJJUUKh7RhAAgAmAzKCX+dkfMC571rA0jql59QQMnqQDBfT9J7nkzyNxamhJsTwrmFR/fKDioINYYwIAOjDGKEAHgcahq2QmnUkGQRDokmHQQAoITGDyBgqFqogygxtCQelDOEyV1kOYlbUlHehjFqUVCjRA5qSXcvxn79SgNVs6A7ro3/QDe4wBVKM/VZPfdzsxdbr1nvR8sS4K1Qa/pdKILe6XhorRBgVrU9I/giYdEeAQjY7RiFV960EpxKo4hTbtjAGg8iljzKEpKP0iQ35X1F0k5ifoiIGGTmPM6X+x5DulI4o/5Jyhw3up9Ot+33XdcPmkkm9Yw+8vq/OXK3Pek8Js/dL7WyGIMwDSqXQqbQpRCUClU+l0unRgbURNAASZVPdHn3j8hRNSmSQAKI2iVIeBgClIGSCZSmUUOppMJpVWALQuqzS1UmnEaxzdD0ilA8SqwCCaSRVeKwDSe+m4s0knepJe1ndRGrGBMUNvO8hs9RyoytnZzYsnDy4JMGSX/fXPP9a8NJWUH9sXJS/x9CStvxrnf5RUKqINWo97dt+2XdsOPqdNHq1Rb/Sbe7ft2r7vtSQUjDLQvU6dt3dHFUmGO3avPK1PooXCVdXbN2x5Y3Q9bVQeAz161oYd2/d/2xHn7d6+Y8+3bREAlVMX7Nty4OGUilF9Bw6/Zuuu5b2hAWig+cQJo1+r3raz0G0HzldIrafj2mZFr9KSdPyhgVaARjeU/YXRTy/rUjq+iusH9ekH03DahyS5bwX56iUjUe/ZrHiSlq+3/duuyemGJgJ0Xcj4fQMR5EnesoDx4emVKQC47OWNjDrnHKMH3uyfPPpSxo5BXqXqNbyLUb/31JGOJPffXJro9EgNY5tDAVBGzSbJPQOhoJEYcPvP/C0nA6lNFF91Pm5gjiSdvzidBAxG3/ElXcgV/wmv6V0x4b7w8drNANQZcpydd9k1a7bPuLJRcZcmT5NC0nJe+6lc3SxVWwEaI1o+wGpPEXFubJwpwiOk8xRx8maPPxbpMcXnetIKnY2IiFjhe2c89yidMJTvx01oDAUAQWoss6HQcuCYnPXi+O6gluZmhlYorGqqFKAUZjNrnSxHaYlG6qU9ZGitdQV6Ychz26jUGorjf5rcv99GrHxeW2lotCJD8X5hxf0vdlJo3BnQGtGexTB9jirB4D8e8yNzQtJzSf0T9lSNhgYApRtcsjNkVHxuZFzp/c8xtIw6PgId4LhloeQ8nWWsJ0lfzWfSbV6hJS3nTD4KGoDS6m1vSc8NuJdZ0vEbhVdzWU+Sns8jADR6bXWejq8ki9Ln3PYtxTr6kIWL3XPCUyjZT6GvvnHih7Qk6fh+HQRAsIjOiePnwzvDaAAKUa2BQNUdUguNvyQdSVquqj9+F+9HABUxZWvo84SjYwymMGSscM9AlcKwZRQhPfnj008s/Gqxo5AUu+ukHu9HHN81iGqMvXiXF4pbNGDMi2IpIpeqyr1eGHWcn9EKSdzBLMXnOiCNy7OhCOnJfQuXL41dtmQ7a/gcFrc2z3hHkTUDO6zwniQd/9MEDQN0fkXI0NG+Oh5QCvmVSpjGJ7S+fnE29CTprLvwxP38fLzWAKCSepoLeQha9/reS75tSukOG2hJCp+/4d7LE0cPb3IDY3O84sLn9lFIV30KDABlOhykkCEvxKk1Tkjve+JPDBlva05FoHTDj8TR8qVMBuO+pidp+eWtJzZq1jS2vOldjt+01JyqKmlJx1Vtn2UoJGm5/TIgAKbN203Pr6ZPO76uQl4VBBpo/+gqxovnwYaTqiQc2wwqggB/4qEoVe8HOsZ7LgiU+oWWpLMPd0efY039CiSuq3JCWrkz2WZdjJyKAECAB+lIz+cyqhMdaflsKn2zOJIipOMXDRGgGx0ZyoNI11lER9JzfjkKVLiJXzeG5qdFrZaII13134+6k15I0pNX9O6OBNBnzoa1XrbdX6oUAG2Mhh6CMx5ZR1of8XRf3H/fXu6doqAAKAwa3e89OpKSJ3NSc3Ta6T0lxrJ7v7bn0JF03NTk+GJETXGdn+gYLe++O2Ld8EgqNWib86RsK1apx8WTOd6ETtvpSXofWdQAJrhDvNDyTuAKhiSdbGiOxMmtgkQQTdW+4dP6CGBX98TkrBOKZK9o8wqdI0nv+P2NIxJo1t10bHPKuJbQiUQiYQCYRhfMfN2RXhjN0d1x8YcM+S8VaMSWVwzN0ZPeR3KjkGxRq/R9OuZ1/sHyzj/Tk95vHBIAWkMpjfKlEcePSxp9QE96udVopYPyJbRkyFkmCNbTk6G/U7dbT0/LD9+nF26qzBj1DR29rG0btJhPx+h0BMkWCnnvbZepZQDysbFtdniSInyp0zDHnCcpnm7PFzMqe6Pwnr0G/Xs5s/ShZ9SF3Hbs5JBV3FXZUCH/Ld5RuP7BGorz45GAOp2W9JuzJC3ffBTDrBNSePJNvYwGAIX+09+P5Hg+cDUt6bmsFCqROdeGpJPPW+qiiiXiKdzRGZeKFYb+5pu8Z8jrTwoafE1Pz03l9V6rFqG4/X9BAu0m9Op9yrkDevXu87tvPxma0sDfhPeUvE9LUoRrZpzzNWNFHEn+65Z77777nlsG3XznnXfe8Qij3jth/tlT7iJDLh8Cg3ite671no6PTQy9WM5AAqk1IvS7T1tNT8vHUHSvc0LHV9vdWA8qRrU6ZUEk5JXANeIiP6WTRpfNF0dxPA4Z3EJHOs5G68XiKbL/6PokPT9tiSvpSMdn0+U/0JOWX2d0gNbLmV9Y3RUGD1BWNxn9qXMk6ck7zr77/ZxlVJzzjN/DWPHeeeaX6vdvP/sXhj58oQeSKk+ACbSklYvG0dLy4xI16IXQ0/GtU7Iiwh2DddnXtGTIG1CgwRXOMnIVTKMl9PRc1f6hcnUOhXT+2loJ1XGFCOlzF7QdSkc6flOa+YSeZDt9oVjScvykKftI0skTRVqbrxh652ND924do/CQ9Qf/U4GPmSVJb1nzyJfvLKcwVlwujDKMFREW6HjXBf8hw5BLAgTIb4LzrSMtr4n7si4upBexByrn0lG4qRPG7/ZCz3XH6pTKE+Ba5kjPJZ2VDtbTk6FcNnRI/2ortLwbyqD1ZgpFtp7ZolPOk15m/3XIebT07iH8m57CdV2bv+6EFMmOQK3E6VWhE3ESDfkQAgXc6EN+2P3qA3SMOpL7svnyC3/bHTm60HFlVwTIrxB8T0/xO/pNjPmiNl4QS8s78CYthZu7YzpD0vHH+lDIq2u9T09aflGsdXB9xPKlUY1ep6W3azsoY3DRfi+0fNvgNh/hXaPqnc+Qjv8aXOWEjl8ZzKOL2JNRC7dTGFYxVvYdrwJANV0sIX9sXfktrWfUeh6+4hz9H0+pVKYAjS4bKfRcgdPpaLmgaLJ14vlat/E7vNDxgTQuj1tankdBYwKFkVeLlNHn05F04f3TaMmQ98KoAHMYko5PGSylp8ivQ+rguANehPPfoyW9ezIwX0Yc36gFJJs+s3vByY8s9UIKt3aCAdDsn6EL+f0FR71BijAqh414yzdHQBeh0AB/ZUgKvzOnS+T1MzxJt6dTq5lZR7rwj8AVcYvyAcnM9+JIL5/VUwo4631aCrPjfxRPz72/U0ajy1rvKVI9EHUW0lG4pU8nlXhOLEknpAgHYuBuSuTVRKtG9aA7F5W2Gugt6fmPEqUAFLfeTS/k/Os/+IaHuQ/Jt8sQaJQdVwQVl8ANzJGWo3A+HR3fe4meli+l8QUdPReVmnwLa8NEVLoI14gjGXIukhrH1bqNOZI2R5Ku5uxMAIPTaUnPbL+jZ9KTnnMAg2F7KRRP0sm3zdHsV3pSJDuk/6zJOjO0QcWwW8WR1k9HAlHd/UPW+JB7npm8ZDvl8JEcuW1sMRIAijomEa8MnqGl+F09Vb35dGR2P+mlegC6rKen8NekwWUSkuKqbwmQyCTTOGH6dQedJ0WWtVdKoVPtWd6RpBfScjLSCgGGiiVFVnSdNVc8aTkAiQCD93phbE6ugRqwQySy+5aWtZsAHRKD71lJIUPegWREJfCHkJ6OzH6+iv5wES/85ppBgMYhGgwTR4Z8VGXwRiRqs7OLca2EpPfXqwDTmGPUHdMIg4H0SW+SQjpZ2woa0cYr6EkK6d28poECVPA8HRnyVt3hAIVOvrosCa2bLKDLwwdVqvkaepLiNz3UsWFFRaMmnT5yjhS/bhB0BAgw9i16EeFhK+LI6kfaAEYhVuXTwbv0FHtwqkmoD8WRInSyGHXqvUNLWh6NBEbtshKz4aerp11w8TvVdEK6HG9EAgAMKjb4COmlqjsCRPdRKG7XKJybFWGOzzROKwSYtN9LjK2ZBPR92zvG71y9evXaX7bSk8xxFAzyJtByBb0nvRwe4skNP5wGlTE4dK0+o6Pjz2UmgWfoGbUcm0JveqH1T5dppRPvMRuJCklvSbHkA8WpIAKTvIcuzt+SChQQ4MqDnnTySerKv9NSeGAkNAAEexmT49XQSjXYRB8Ry3hP0ttVPbTOp0yHYx44yNDzcBQX0m148KqGCDR+Q41+q8S73Mo+OolelZudF9LzgxKDgc6L5a/1oaF1628YipDeWXHOepHQ84sZBikdh98tO2hFxPsfDaKBeYpWaPlZ3dHPiRVb/e6IlAKg9GzxIhLy52HDoGp1vnZxLgy9iDgbdSI+5OuVCYXCE8PWkHTyXxHxzpE8OLETmtZXCr9lAtNpybebw2i0bHYrSRF+UF8H5m0KGZ5uNACNZt+QtM45a631jM6sjUAZFQOlG71IIcnTYAAY9NzI6MbfY/BBktxav0UCAAIMYZYkl7Up7QiNxuWNV/DQnyltH0AVooxG++PfcKSzVn4ba0MRkhuvPrE/kMBvHeB0HtxwZ3MEiDa4bNkW5raORkIF7+wJDz7bDQpRjXpTl+5m/q1bF549GCqBQg1a3Lh2/cbdczJaAdBB33nbtmzbsuyYVK2Rm2p27Z3b3yBWoe0P3Ldh7fTmUAAUgD5jj3tz58bNeTdt/25CBoeugnTfoPK9HSS9tdYW5L21jmRu/88P3V0KIDDQ6jeCSl03NgVoANAG445NXTkxldCAKmoyqTZgEK+Bsp5PPfjwww8//NCj1xSnEoDRKFwDdeskMxpRhZKTGhSXQSeQVCY1oktaQesYKDS9tXumDDDQAJTSAJBOFRpAa31oqN0vAfSd8vb7/G0/eXPOSYPKkWqgjMZ/UaEMgNKIKiRO7IS8piUAGOTXpgyFa4ND1qooDSRUJLaBObocGkgmAMCgcJ3WGvm1MThEo/AbmwBIFo8+9+wzr8rl8/zinZlnjqud0AAStQL8t03K4BADE6OSyuBQVTIRH0Br/PczmQSOqYCCTmutUbgKNA5fAFZQOCAmGQAAME0AnQEq8AA5AD5VHotFI6GhHQzmiDgFRLYAZRnCgwpGNX/tX4d/LPjYaq8oHm3/h/338yfnH/rvUR+ivYI/Vbzqv2O9xv7beoD9bv/B/sfdp/2/7De6P+wf6j9ZPgA/n/9u6zn9yPYN/Zb//+ul+2fwZ/13/d/uR8CX7K//f2AP/t6gHCLfy/6QPHb+wfix+znqn+M/MP3b8s/7x7ZWJvq41Qfl33R/T/3nzy70fg5/leoF+VfzX/TeIrsbdG/ynoBezf07/af4PxuP7j0E+wP++9wD+cf0v/b/m/8X/4X/e+LR9l/0v++9wX+Zf2L/e/4D8uvph/pf/J/j/zQ9qH53/jP+x/mv89+yP2C/yv+n/7z++/kr83Psy/a72TP1ja5tdIBnjPbeGUEBZ98CoG3dBXjmcltSJF6Q1jdlcNrsgbadFc6yAKGcRopR9PHE4ZsIuaKuLa+ZUU+duSqJeGG91gLo+Jz0/GCoiyyaQc2+9CC/8Fe8AW4dSY5FbRY2vbnI+oaLS0rXCJDTWnVcSlKGD5MZl6r57uCeOrJLVqbp1EUWuj/BGYtSPK11IVUBBp0vhDeiA/SN+i3Jy0cs/n4/XksYCIrw+csX/Dj9M1CLqQjzpfum77mffpi8F/6tugSEzrio68uk/Yf8pdLt7aDf11gNp9zF+iDT2Wq3Sjw5FOghKlk7fwNSk4QYf3DKGX9zNjjzQPcTKOxakkcpK7EYhy04wh+kLgUmrHCtWSZAmkJ80z8UH5pnq91zQm3KLwHD4c74cuDxozA51apeSSA2nC8fu+q6q4Yskea5ix25XO6nD/51oP8O0YeIzNZu5IAA/tyWj/B6s+WTvNO1eI0dcvc8uB+jNLc5j5i5uei9BHf4GTxpMm65gsUtTuiUFhOQ6Dsv0ypl+u4VBTiKNV6ZXKrHbhpRTZGI2lLhGCttRcXOmkVf31zrKW+aIyj806Pfnm2j6Nz9LbXNuFzYqUOa0FbAuAI8nLyecCFgEa2ST6q8x8CsJuFst1TakbITbh8lwjK+9pbOB/EvZs08jYwtkyLHDK597bTxn1G+2nlPtgmRb+83dv4M0QcXxZhEpj4FE7HRcUF18bp74KS8sbYXrQtvqihVd0jnLxGuogUhJU2ANMjsUxB6NjajBmizFOHqbV4bmL3IKtGI1fRIC/svvtkcKCqhNy1xTopZWX+AHHpzf/qg5qw+EOLZ2UEiYlY8ppoH1eib2kV2IcyxMhvTjFPFbWmwjBR0r3z+R4+3JCAdnJMyf5W4JIqgQWJayqGBRuF38YTL3GUGRhQkvbIQ68zibuNM8GX4JIqIparlFMTBXiMRqMccz1T8WYeGDwu4kgYsxkoAqMoc98xfAqvwhDq8FcQLfnwyfPwAiC6msWxa6bCt+RWI6/2Oytop12B5GFRCeoErQfWISwEaAvK8y5VBd9bPhyNP70GyQwdNeQAJWzjtknBBapbpB8QAw8Hgf1tETSc/+yL877Nkzag1S6trxzfEpzP4w6GbOBJXpqpHhpsx/RjVqfL9JV0CqtD+oSuzdpf2ne2vU6FzqZPCwhk41wM1Xt3gx6AgKL7rtTb2GNPWj0sQXbgM+4QpcC/Tb/qg/4i1fj7q+TLPuw3JB6POnOf8H0RN7GL16dNHeliElHPooXGrFcWTIdST20EPIuLG3axf19Opx6mXiW1PC8sKNFXY6Bn08glBoiiGdXz4P+yYAYdvjqEw8pZpgbpE6ZDVkd/qDkV/UCdoYU9Z5uUINbLQ0p4CRZQa1snGDFVzlIBZ5AH13jfN/4ihT0gPV8GVxBydKj6KE9sO0aXax0SP6hhIOQLXX50yfLSuR4ChrxuEnYdMqpMKC2GYDZvvRQJe0P8W/0m/FFiLFCUe/yHkFDH1mEncSMMnE+xIEV2Hx/DMR+viFMnKwEIyxLRLaBt7a1OBAbeUMCLWJWY0G2UECVb9t4D3KF0Q69tOOKoQG3k4c0hbP2bTYImfIPpRfsxVPsvVgkZEq1Nui3Yt+g/4XPOWBoEbpxswlx43U9dOdhuRtd+7Gl1+7X6XGlIX1o/QSiW1rlYdZTs+qLpv4RTMHP3edSbeaMzi8TbU5YJFYeqDyM+5dcDUonHbXanIpUx5VkHEAqpDFXygvfeJr2gl3WL8IGFOK1jwVFpzlTRXXZjmYgsswGt01EnZrG5HwEznzTloWQaz9IGX4qqLBxE9ctBSIgxzavuAcn4aXq3v40riC5FmsDaaJSxVg3oGhtImFj8QBuWi/agbLw+9IT+esdVD1FrAX8cuXmLYHJ9XhWTV3c8RzEA/8Kxa2wM3EAZhtm4VIJUW4YBAhyV+XO9DT3M3eiaq6aWw0PKE/mky73ANKKNxh2cxCJFB4vEzxRRfAGP3OQrOh59OuNpZvsoPnmHp2soU1kx/1e7wq/Ne/1jQOJLrRfAu9rYSO/36M62FSW2+lCGBqq5SOTZ0AfdgDOS9UE3mccvv9KoT/DuyKiqZfFJ+rJaOpTs6J3pJUXdr6IZRONn8+GOtHOHsMLUI14+7nuVYzpwjde15v6vHSBFUZFAq/ZAKpyd81pOwbjkcuLcyvnASfYBWsOnMs15XO7GX2wQGfwY86E3HsYpz633X+aZGRQ6uVPOtzcfzQoImj6ff7hYqXh2YfWjoyYatZoawtSpBpJv4JPzZhwP89YSEC/ZiVIV+baBaNc+vzvME/HPM3kXP+Z6w2BkGB257pFL6OuAisOvBjGmu3ywwIF/pAQTT9Uei3H+CGJuA2cxVoihLasiPRI1LaaAYU8VFCv9NNESGGgWKaeak5BC0Q+N2Tts+FNW6gYBiIoD4PUxyYR6xCS+Ew4/se6xesIrqayIcSoBiFkKz7Yj3BOzKQEpz8UAEweBhNosdgjQST+o2YPF3OcqO7HKQjWZ4as2QY+ZPQJeiIirPLqjVzCnms+lm8jHSf2keEzReWAVKzoCwHnjmtfUZYCWiDJaCiYB/VoYEdVFC+jnvcACf8stHtG4xNR4MFXz5vl3h4ZfDoYwPLuE1uzLPCnhMMVm0IJPPZoBRJPsUS1MdNAgBYiXoYxsiiW6+jgJH26VqFtAiEkdXi2A3l7vwseU0zqYhghpYmp3jaFtw5x1TTKw9X2R6jynb4sSMWXE7SLmQ3G/EZiQ3b5NIVwREstzcqByzS3NzKMgEQVLTiRnl7lPFUYHsCzsQmj+hYCdbRQD79INVZF0gih31/TUKJkbv6wN2Qq4k/FGtasnhrkJCc+ta6b+CzbdOkHl8POzoqU+h0hxfz6TtbZEeTl6dPhwG2+Tn8trFrVQyHcHcbG604ANfbs3+fXTXQZPQq5ImNDbCukKx8usRYzdkJ6MGj8PKDqaLsTynjM0TOfbESOYCbqr4wx5NmjF7fyCShXXTneTzHmg3ynktjpY2DPRsv/QA55MxGnznANfjIVvu+z0raKLMf7qoMxJMU7a6N9jChRARxpLqGQiA3bGilP3kr0Ro5JYgKNi5CNBsvlzcRi4hyX/Weml2an/We+jqxn/2ePsQsGcVfCi0WSTEl1kwNTpvvdG3JZKkaZo6r0yIdI/p7ksf3H+Dk7uBHImMeNJLWKslo8/Dka3J9LiGUdotEDI4pjBNkc/wK7wWSOWirRny4XLBMyROgzGt25vo5VrcUfFes2hR+MqN6T6tBh1yJQ4wmVEAP2CIOxSyFQ5nUAo1iG+b1t4QvOOUHYmkM+eKrsYoPhqsINF5PxyryR2f+aPXp5NQPUSb9MylzANKYUfmTVgUrV6CbPJUTKaXElYlSLhFn1lIjog21flL6Vabx8g902tQdxgF87asSgx6MrAGSOLUeH0CiTQt+rXjT74Pyj8Mp1r2Ams/n5kN8fNF+zVcGjeD1BQHjzZyFNMcIDQcE2XgUrY2TGhRP72KlgYnLVU6SBvauN2lArHBbfODs+pz06SM77LpcGvqNNkaMLHIIl7KMAiDJeGcZJpMG/d9tf4hj9WpKrmLOUlK/QXK7XQjLNTQHIYG7YcUHext3jSsJRGc4VUsudrhTck6rFsK7dIPmjCMnf/LkrJxZ1AwcZA4Gd2AejQIqOjlAoeypOfC8ybrg/RIdGKCU2/kQtjkkRoNzMIvvwW15rsxDo0lKFJdol5Y+vHYxEjikiwiSfxcIX5Gnhv/5fADxffS+JDnhwf5M5/V3PKRsm8U83kDvyx0reLa2Bndr/0KR+mI256kjGKzlput28WHZO8EPhjFTd/HzmcDxxcNC0sIvK9lfFqX2l32dM7j3zBqesKUJuAdOUKwetp8p2ceuHwBK9uF3ESGSKCgqOhs1Kbpe0tXRD2kfSScn7q/EPykgjvCkO6/JTwy0w2t/ynPjysUGhcFosudkIdlsIRSpTaU0992cV5Rr3sP4ocvRp5UtnGaO4xSNPuus8tdWlfQbDF0vxU9E6Oq/xox8z2v587DkSxLMCqtDEDBRfyZuOYPnMZ7zpntu9kzPhxQu1bTLnv02VwK5jjn4juODD08+td9BcCV976vv/wFAexsg7HaCf7rswMIZBrVc7YTK1Pr5bT9wbqzWGFQaWPrdHFzALM/vKNZYIH/TUnbe1MUuk4Aky6uZjvUbevQ/wV7eMU20VTEiQ5kuZfTm+RSLi8Ysg1vhNywxxON/GV+GjHSl5GUXpc4bXPkXUlVTIBYxO6vNrVuupBtz5oISPaCdArjvj2tSjEwg8sTGH5qwaLuhDHFzmqOZAjfylmZHAQtCBSoEMv6Hxt/cSaFXAa1exBwLLxaQx5I2yr5OGI3v/eHF898GwAo6laEV7iG1tMUSNSWtGN53TCFQ83YgAonBjuFo+38PTGDXaGr1m+Jr1Gg5jbBqYrFJMhoWFX7dToYUppoUDmJUAdnQugPbTJAgBQEnQTtcuDO2kPKQvidChdTePU5M9nSvVwRWa9ycO0HvP+3IPVqEN6Z1xGjGK3D9z6xXoUzu8dki8yIbCMMgn8yFPUEmuotZUZf3H8/wRxVnKwlqvTZ+v4WN9SiwwsZHQxhav3HuVp1e+HoJX+0P1epAIAkERcd35YJtV9QekWhDaUJuWq3qFluH6eqsj/3Egv+CHTyO/FMNgoank1jPKDWhGv1NOElCtSBzaSLOCEZwczZpn8w+ijjr49KOUy9FTTr6rant3mcRl8EnIbApmKQOBzyGnFh1nwDPHj5FOnpyVspl8AztNjqk+5Swk62Yu7RR7PJTSMfhpKBF/ysYW451VwxWKuZd8l4/5IUA1jPXrdITdTb15XroO2B/EpRmyKUvcfPcgPqSEy676337mKFoUPhQ+f0XoNwpzGTID27ZMWE4jNPLAjKrZlYjTNX/ns0m35ihzQERg5aCJ5zNr2Gm84L6+xQwBt3TzUANVwMueb4VU7ZB6HsIMOrgtBFOD+MH15zd2g0qGnVmfUQFerQr8apYkOlPrFduTzWbzixyzvL4eKhejFnckx065HJoyQ72Bh/PBVStOncgtJnPlR0Ra/x8jFhsT8mYlebxzZN9RS5LRJdY5d+ytvoFO/iSGmi9TPiEnVQp51zPT1w/vRdSfYqbsHedOK/6S1u/9t3akw+zCTsRRPhyg+c6T0nY/IxtEBeFQfDLlBLPi0JgMC85guTDzxbTn185WUIAL/0uxDcPdnYE+5Lo30LOtAgy5fr/aCUjlhDJuz88DRDylbSXLAbP8VNxfTCpKprCrSVVf/9DuJ86OJKHMgf+TpMywlRhf/1mJWvJMloZyagUYOPmUp9SdvAWYLDKhh1AIz87vVOq0IPg4OGZIRpQd30KUR/U9HYT9yoimO86M8Af+oxMHP8JDR9Yr+VQSLBzvsMilx4e61UkOlSfZ/6iOPyoC4CN5tx8lkHNKZcba2S+u1NRAC7TR/AqZZMCt8LQ7fjsklDe6fQCGrji9zFdGlTzXePqiFF6pONylFSbiMx4imb7f4wV+LtHXI2jfUXY+KUkpva5FgA5Ywp+ulbZmYp4IsnZoEi2Q7h7M0NY6n3/eaHYuD+rhDKcufTPfjtPx1sezGWlRfXtxrSEPiy852C5wOH5apvJic5Br+BASLruWPmpEdPGZJolnBfgUUbkmvP8M2stNSr+tmxzh6RB68gIuY+HjXV3x4bXLE1Vb7Yd3H5tehs7weJapp8s9sm0DtNtY/3rWOVWHtEQaXZslX+L72X6jTmUUd/344F8Pt2lC7P35j0yyFFfprXB6UQDo3Mz7YzzgrgiGWvvxwf/xH3rn/Pm9wGNiMbJnfkPhwJOWxEpOI/O4bpOMmH2LYarf+oUwvh3mjWB7Dk3ssYPDdeBjXQKFU+iCnwbFVP+imNoen3hUYZlDfw/eDMRUX6oolLR0tgzpiOjOo7aP6qJZZKpI6YwwXdUSx8R1Z/gLALvjX205e3+G4O/dEwZ1M7q6+3r/y3XZGOWyt4VJQnDBlooVd+/smEEBYMJ7b6NmrbWXFW1xNCqcfyhwvLqeR4/X7ps3M/EuJWtcQuWBHZE/+c4/l6Zc+++rtCr0phOvHTCaSHS6ar3mhPjSwu0VqYga6WTpFxYYOKqfBgFvy1G43c0CzGGM9ZqmfatVAEOvHfwNztRbQg7+v94CZK+rypozSnBH3860iJUTJP/JZirqFxhrAfRMlvTvYWc/gJF73w2070k//DY/wu10lnOv594a7hO7DgT5ZUZiRqSPKGJX3xWpFf3yaQ6hnqC9lCI9cYYlgSHF/u/HgMrvqllbXR+4XNl9k3fM9tH5hL9MoINx9Jn9rdzDoXdiC4fNneFLRPZ+YczNkXd8NK6VKed8g/vS2nGgW1ePmJwA+N0TrGGMAAKZRFYq6rpxaHBHivaBENnCODPEJPsau/GLzIqtQjoMPZxBadf0tIyvlO94g2ag2ShSoeX/oDvvf0btRyJ1rFDJIeuVAHY4lWi6pWjd6CCFiRJLWzNbCB9jkPeWvGnHSbWO8i5OJGUqVp2wUeWjpYa9vuoZq5I5hl8DfLV1DZIyEXez8QqlGlXGWVuDkED4c7C03Wav+BIRlx2VKiJZeovcb1X8nDIO2f6uVi6EmKJrgB4t17ShxoLzjQzAlKFr1SPHqKQMn2lzOetN+ygJ8n89/nI9YM55nApZjxrhyfM97QxHesQXeSle+5Kw9ULpG2dqkSVQpmxAOG4zkwT+ncvI1YnAmXacpfw0kegOGdkkOGJ0SPUV8RoDZgCF28S6RlY7GSlRXZhONwhb0ZrcOyDCUXXX9LoRLPRU+8SoRnvG2fHQigXeUPuhoAPKJGcG+x5EeKsZe/BRgndOb4z+RXAWx3pPMh2zhnAI7QnQ9CdfvevvZlzw3RJn8sJlNcwWc34E6cL8P4drQhdFql+9YSzNUIDDzdAYQP0IpZIEfk9ChZNhqm8K9DSAKiVfozayw4/u9cv4TcNaHGwc8axPNY5TuchMDU/KaMFrqmeJR+zuv5sIzbae5LVaeaqG+mI6YKB69PYeqsbyGc3mxsiXaW19NsThYliS7e+6vUu0AX/W7+qcgCcDsdSF1/gWTUqV9n2npbZPbrhbxphPv7kPDEI07ZmDFSYyjWKw8o/ZvyT+mAhT0HlQUw94sYrS/wFlGGQUsODemE8fmX+lsMvNEzBTW6tSfVTZZpQRUUIapIF1gE6GNaGCFfLoxGXmsb22xMAmIvw5ZHDz8vMx/qHH4u8kuON8CeAFTRj1H376/7n/5z+FzXYDt+38C32hcCF8jXmcpCVwY13PTTTFB4pAblL1v93sE+E1OtK/J16KwP9IcTVfQMHEYDS+aBbH18QtravxYKKSNgFM63qDg26+RrsHVKrglUktK3+6FOc+Bf58Q9fReSxK2vSRqn9t2F5rcRI0sWtxfdUOwK4ufUqI1LvOf7D5l2F84yqeRq5pJV1kh/HUE/9X4EFH5KmQQ8uKgY/2ixxwDq7ulsIFvr//tu3VCb2ag6wLsLQFXBz233JpgBVKiHUK4oz+IeP25RHrYE0kn3i+1tFRyvIne3IeCdOlikyrAHVakC4VfXmA348lzQucPMSu7xng3U6GDEVwdFUmivgv+sRaROF7M/oO9sC8HzCjnLny6kDmnQmDtDMljwX4tqooTfZLxLisoJ5bamz66xprjJ5jB+74swWNyBW7uoxN4WdhBV19eA6gZyav3OP5AT6fzxTbu5ZS3SbAfGnDG6SJXR2D0v4rj7Pm0u8AfwItq9xPzRrk7hoMmNAeMunpqyHFEv7TwUOx6WuLOUk0lb3xsG1Qhr0clEakWOvfAKY7+Jn/9R5AIsppNYVxXPDkTr3RK/IkVJsb9QxMh/Th7vS1kcqExVbQ/jsHAL7iy/n0xG80EK94l+FdrfCZJ/79nWFD6fD/WTbAjA//vhJv+oddDsfQWRDIrxhE/6+wZiunkbptC9RUBkg4vWdBjaSg76hX1HRBv8TN6P4rQiK8k6lrnzaQ6P6+LYnNdK8m4dtsTP5OYr+NWSpx0cdIUleej5yaX24/uxv8XlmYbAgIoK3QoVKaHLr7rNP8eWkpJY+fp3mPUkUqQvMrVMpw9h2aYKWm6Boi7DNHsvWEmVPQ/fonmLTUsLUYaa345PFim89nPpBX9WZ5Beq94iF8SSV6Wfh7xkvS3LBxPL71YwAAAA';
const VALID = [ST.SENT, ST.RECEIVED];
const ORDER = [ST.DRAFT, ST.SENT, ST.RECEIVED, ST.CANCELLED];
const TONE = { [ST.DRAFT]: 'gray', [ST.SENT]: 'amber', [ST.RECEIVED]: 'green', [ST.CANCELLED]: 'red' };
const HEX = { gray: '#9aaba3', amber: '#f2b544', blue: '#2f7bd8', green: '#22a874', red: '#d64545' };
const WIDE = window.matchMedia('(min-width:900px)');
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const S = {
  token: '', me: null, docs: [], customers: [], users: [], settings: {},
  view: 'dashboard', month: todayYMD().slice(0, 7), loadedAt: 0,
  filter: { q: '', status: '', from: '', to: '' }, sort: { k: 'date', d: -1 }, shown: 30,
  charts: {}, detail: null, form: null, setTab: 'me', pick: null
};
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ======================= UTIL ======================= */
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function pad(n) { return String(n).padStart(2, '0'); }
function ymd(y, m, d) { return y + '-' + pad(m) + '-' + pad(d); }
function toYMD(dt) { return ymd(dt.getFullYear(), dt.getMonth() + 1, dt.getDate()); }
function todayYMD() { return toYMD(new Date()); }
function parseYMD(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parseYMD(s); d.setDate(d.getDate() + n); return toYMD(d); }
function addMonths(ym, n) { const [y, m] = ym.split('-').map(Number); const d = new Date(y, m - 1 + n, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
function daysIn(y, m) { return new Date(y, m, 0).getDate(); }
const nf = new Intl.NumberFormat('th-TH', { maximumFractionDigits: 2 });
const nf0 = new Intl.NumberFormat('th-TH', { maximumFractionDigits: 0 });
function fmtNum(n) { return n == null || isNaN(n) ? '-' : nf.format(n); }
function fmtDate(s, opt) { if (!s) return '-'; return parseYMD(s).toLocaleDateString('th-TH', opt || { day: 'numeric', month: 'short', year: 'numeric' }); }
function fmtDT(iso, short) { if (!iso) return ''; const d = new Date(iso); return isNaN(d) ? iso : d.toLocaleString('th-TH', short ? { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
function isoToYMD(iso) { if (!iso) return ''; const d = new Date(iso); return isNaN(d) ? '' : toYMD(d); }
function monthName(ym, long) { return parseYMD(ym + '-01').toLocaleDateString('th-TH', { month: long ? 'long' : 'short', year: 'numeric' }); }
function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
function uid() { return Math.random().toString(36).slice(2, 10); }
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
};
function thumb(id, w) { return id ? 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w' + (w || 300) : ''; }
const ICON = {
  cam: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  img: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
  trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
  check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
  send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3h14v13H1zM15 8h4l3 3v5h-7"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/></svg>',
  print: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/></svg>',
  edit: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  more: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  copy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
  ban: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  doc: '<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 14h6"/></svg>',
  done: '<svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
  key: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M17 6l3 3M14 9l2 2"/></svg>',
  q: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>'
};

/* ======================= SERVER ======================= */
/* เรียก Apps Script API ด้วย fetch — POST แบบ text/plain เพื่อเลี่ยง CORS preflight */
const READ_ACTIONS = { resume: 1, getData: 1 };          // อ่านอย่างเดียว ลองใหม่ได้ปลอดภัย
const TIMEOUT_MS = { uploadPhoto: 90000, login: 45000 };  // ค่าอื่นใช้ 45 วินาที
async function api(fn, ...args) {
  const url = window.APP_CONFIG && window.APP_CONFIG.API_URL;
  if (!url || /YOUR_DEPLOYMENT_ID/.test(url)) throw new Error('ยังไม่ได้ตั้งค่า API_URL ในไฟล์ config.js');
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS[fn] || 45000);
  const mkErr = (msg, extra) => Object.assign(new Error(msg), { retry: !!READ_ACTIONS[fn] }, extra || {});
  let res, body;
  try {
    res = await fetch(url, {
      method: 'POST', redirect: 'follow', signal: ctrl.signal,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: fn, args: args })
    });
  } catch (e) {
    clearTimeout(timer);
    if (e && e.name === 'AbortError') throw mkErr(READ_ACTIONS[fn]
      ? 'เซิร์ฟเวอร์ตอบช้าเกินไป กรุณาลองใหม่'
      : 'เซิร์ฟเวอร์ตอบช้าเกินไป ยังไม่แน่ใจว่าบันทึกสำเร็จหรือไม่ — กดรีเฟรชเพื่อตรวจสอบก่อนทำซ้ำ', { net: true });
    throw mkErr(navigator.onLine === false ? 'ไม่มีการเชื่อมต่ออินเทอร์เน็ต' : 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่', { net: true });
  }
  try { body = await res.json(); }
  catch (e) { throw mkErr('เซิร์ฟเวอร์ตอบกลับไม่ถูกต้อง (HTTP ' + res.status + ') — ตรวจว่า Deploy ตั้ง "ผู้มีสิทธิ์เข้าถึง: ทุกคน"', { net: true }); }
  finally { clearTimeout(timer); }
  if (!body || body.ok !== true) throw mkErr((body && body.message) || 'เกิดข้อผิดพลาด กรุณาลองใหม่', { auth: !!(body && body.auth), retry: false });
  return body.data;
}
async function call(fn, ...args) {
  try { return await api(fn, S.token, ...args); }
  catch (e) { if (e.auth) { signOut(true); } throw e; }
}
function applyData(r) {
  S.me = r.me; S.docs = r.docs || []; S.customers = r.customers || []; S.users = r.users || []; S.settings = r.settings || {};
  S.loadedAt = Date.now(); S.docs.forEach(index);
}
function index(d) { d._h = [d.no, d.customer, d.branch, d.address, d.note, nameOf(d.createdBy), nameOf(d.sentBy), ...d.items.map(i => i.code + ' ' + i.name)].join(' ').toLowerCase(); return d; }
function upsertDoc(d) { index(d); const i = S.docs.findIndex(x => x.id === d.id); if (i >= 0) S.docs[i] = d; else S.docs.push(d); return d; }

/* ======================= TOAST / COUNT ======================= */
function toast(msg, type, retry) {
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'err' ? ' err' : '');
  el.innerHTML = (type === 'err' ? ICON.q.replace('22', '20').replace('22', '20') : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4cc492" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>') + '<span>' + esc(msg) + '</span>';
  if (retry) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'toast-retry'; b.textContent = 'ลองใหม่';
    b.onclick = () => { el.remove(); retry(); }; el.appendChild(b);
  }
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, retry ? 12000 : type === 'err' ? 5200 : 2600);
}
function countUp(el, to, fmt) {
  const from = Number(el.dataset.v || 0); el.dataset.v = to;
  if (REDUCED || from === to) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 900;
  (function step(t) { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); })(t0);
}
function busy(btn, on, label) {
  if (!btn) return;
  if (on) { btn.dataset.html = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>' + esc(label || ''); }
  else { btn.disabled = false; if (btn.dataset.html != null) btn.innerHTML = btn.dataset.html; }
}

/* ======================= ROLES ======================= */
function can(action, d) {
  const r = S.me ? S.me.role : '', s = d ? d.status : '';
  switch (action) {
    case 'create': return r === 'admin' || r === 'staff';
    case 'edit': return (r === 'admin' && [ST.DRAFT, ST.SENT].includes(s)) || (r === 'staff' && s === ST.DRAFT);
    case 'delete': return (r === 'admin' || r === 'staff') && s === ST.DRAFT;
    case 'send': return (r === 'admin' || r === 'staff') && s === ST.DRAFT;
    case 'receive': return (r === 'admin' || r === 'staff') && s === ST.SENT;
    case 'cancel': return r === 'admin' && !!s && s !== ST.CANCELLED;
  }
  return false;
}
function nameOf(u) { if (!u) return ''; const x = S.users.find(v => v.username === u); return x ? x.name : u; }
function initial(n) { return String(n || '?').trim().replace(/^(นาย|นาง|นางสาว|น\.ส\.)\s*/, '').charAt(0).toUpperCase(); }
function custLabel(d) { return (d.customer || '-') + (d.branch ? ' (' + d.branch + ')' : ''); }
function badge(s) { return s ? '<span class="badge b-' + (TONE[s] || 'gray') + '">' + esc(s) + '</span>' : ''; }
const isValid = d => VALID.includes(d.status);
const isOpen = d => d.status === ST.SENT;
function sortDocs(rows) {
  const { k, d } = S.sort;
  return rows.slice().sort((a, b) => {
    let x = a[k], y = b[k];
    if (k === 'status') { x = ORDER.indexOf(x); y = ORDER.indexOf(y); }
    const c = typeof x === 'number' ? x - y : String(x || '').localeCompare(String(y || ''), 'th');
    return (c || String(a.date).localeCompare(b.date) || String(a.no).localeCompare(b.no)) * d;
  });
}
function tasks() {
  const g = [];
  g.push({ key: 'draft', title: 'ร่างที่ยังไม่ส่ง', list: S.docs.filter(d => d.status === ST.DRAFT), act: 'send' });
  g.push({ key: 'receive', title: 'ส่งแล้ว · รอแนบใบเซ็นรับของ', list: S.docs.filter(d => d.status === ST.SENT), act: 'receive' });
  g.forEach(x => x.list = sortDocs(x.list));
  return g;
}

/* ======================= LOGIN ======================= */
function showRetry(fn) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn l-retry'; b.textContent = 'ลองใหม่';
  b.onclick = () => { b.remove(); fn(); }; $('#lErr').appendChild(document.createElement('br')); $('#lErr').appendChild(b);
}
function showLogin(msg) {
  $('#app').hidden = true; $('#login').hidden = false;
  $('#lBusy').hidden = true; $('#lFields').hidden = false;
  $('#lErr').textContent = msg || '';
  $('#lu').value = store.get('dn_user') || '';
  $('#lp').value = '';
  setTimeout(() => ($('#lu').value ? $('#lp') : $('#lu')).focus(), 300);
}
function loginBusy(on) { $('#lBusy').hidden = !on; $('#lFields').hidden = on; }
async function doLogin(e) {
  e.preventDefault();
  const u = $('#lu').value.trim(), p = $('#lp').value.trim();
  if (!u || !p) { $('#lErr').textContent = 'กรุณากรอกชื่อผู้ใช้และ PIN'; $('.l-form').classList.remove('shake'); void $('.l-form').offsetWidth; $('.l-form').classList.add('shake'); return; }
  loginBusy(true);
  try {
    const r = await api('login', u, p);
    S.token = r.token; store.set('dn_token', r.token); store.set('dn_user', u);
    applyData(r); enterApp();
  } catch (err) {
    loginBusy(false); $('#lErr').textContent = err.message; $('#lp').value = ''; $('#lp').focus();
    $('.l-form').classList.remove('shake'); void $('.l-form').offsetWidth; $('.l-form').classList.add('shake');
  }
}
async function bootApp() {
  renderShellText();
  const t = store.get('dn_token');
  if (!t) return showLogin();
  S.token = t; $('#login').hidden = false; loginBusy(true);
  try { applyData(await api('resume', t)); enterApp(); }
  catch (e) {
    if (e.net) { showLogin(e.message); showRetry(bootApp); return; }
    store.set('dn_token', null); showLogin(e.auth ? '' : e.message);
  }
}
function signOut(expired) {
  if (S.token && !expired) api('logout', S.token).catch(() => {});
  S.token = ''; S.me = null; store.set('dn_token', null);
  ['form', 'detail'].forEach(closeSheet); closeDlg(false);
  showLogin(expired ? 'เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่' : '');
}
function enterApp() {
  $('#login').hidden = true; $('#app').hidden = false;
  document.body.classList.toggle('no-create', !can('create'));
  renderShell(); setView('dashboard');
}

/* ======================= SHELL ======================= */
function renderShellText() {
  $$('[data-name]').forEach(e => e.textContent = A.name);
  $$('[data-sub]').forEach(e => e.textContent = A.subtitle || '');
  document.title = A.name;
}
function renderShell() {
  const me = S.me;
  $$('[data-avatar]').forEach(e => e.textContent = initial(me.name));
  $$('[data-myname]').forEach(e => e.textContent = me.name);
  $$('[data-myrole]').forEach(e => e.textContent = ROLES[me.role] + ' · ' + me.username);
  $('#unitList').innerHTML = A.units.map(u => '<option value="' + esc(u) + '">').join('');
  renderTaskDot();
}
function renderTaskDot() {
  const n = tasks().reduce((a, g) => a + g.list.length, 0);
  $$('[data-taskdot]').forEach(e => { e.hidden = !n; e.textContent = n > 99 ? '99+' : n; });
}
function setHero(title, sub) {
  $('.hero').classList.toggle('compact', S.view !== 'dashboard');
  $('#heroDash').hidden = S.view !== 'dashboard'; $('#heroOther').hidden = S.view === 'dashboard';
  if (title != null) { $('#pageTitle').textContent = title; $('#pageSub').textContent = sub || ''; }
}
function setView(v) {
  S.view = v;
  $$('.view').forEach(s => s.classList.toggle('active', s.id === 'view-' + v));
  $$('[data-nav]').forEach(b => b.classList.contains('avatar') || b.setAttribute('aria-current', b.dataset.nav === v ? 'page' : 'false'));
  renderView();
  window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
}
function renderView() {
  renderTaskDot();
  if (S.view === 'dashboard') { setHero(); renderDashboard(); }
  else if (S.view === 'list') { setHero('ใบส่งของทั้งหมด', 'ค้นหา กรอง แตะเพื่อดูรายละเอียด'); renderList(); }
  else if (S.view === 'tasks') { setHero('งานค้าง', 'สิ่งที่รอคุณดำเนินการ'); renderTasks(); }
  else if (S.view === 'settings') { setHero(S.me.role === 'admin' ? 'ตั้งค่า' : 'บัญชีของฉัน', S.me.name + ' · ' + ROLES[S.me.role]); renderSettings(); }
}

/* ======================= DASHBOARD ======================= */
function monthRange(ym) { const [y, m] = ym.split('-').map(Number); return { from: ymd(y, m, 1), to: ymd(y, m, daysIn(y, m)), y, m }; }
function renderDashboard() {
  const T = todayYMD(), ym = S.month, cur = monthRange(ym), isNow = ym === T.slice(0, 7);
  const pr = monthRange(addMonths(ym, -1));
  if (isNow) pr.to = ymd(pr.y, pr.m, Math.min(Number(T.slice(8)), daysIn(pr.y, pr.m)));
  const valid = S.docs.filter(isValid), inR = (d, a, b) => d.date >= a && d.date <= b;
  const curDocs = valid.filter(d => inR(d, cur.from, cur.to)), prevDocs = valid.filter(d => inR(d, pr.from, pr.to));
  const sumQ = a => a.reduce((s, d) => s + (d.qty || 0), 0);
  const open = S.docs.filter(isOpen);
  const recvPct = curDocs.length ? Math.round(curDocs.filter(d => d.status === ST.RECEIVED).length / curDocs.length * 100) : 0;
  const mShort = isNow ? 'เดือนนี้' : parseYMD(ym + '-01').toLocaleDateString('th-TH', { month: 'short' }), vs = 'จากเดือนก่อน';
  const h = new Date().getHours();
  $('#heroTitle').textContent = (h < 12 ? 'สวัสดีตอนเช้า' : h < 17 ? 'สวัสดีตอนบ่าย' : 'สวัสดีตอนเย็น') + ' คุณ' + S.me.name.split(' ')[0];
  $('#heroSub').textContent = fmtDate(T, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('#monthLabel').textContent = monthName(ym, true);
  $('#nextM').disabled = isNow; $('#nowM').hidden = isNow;

  const cards = [
    { key: 'qty', label: 'ชิ้นที่ส่ง' + mShort, val: sumQ(curDocs), prev: sumQ(prevDocs), vs, unit: 'ชิ้น', icon: 'box', primary: true, go: { from: cur.from, to: cur.to, status: '' } },
    { key: 'today', label: 'ใบส่งวันนี้', val: valid.filter(d => d.date === T).length, prev: valid.filter(d => d.date === addDays(T, -1)).length, vs: 'จากเมื่อวาน', unit: 'ใบ', icon: 'truck', go: { from: T, to: T, status: '' } },
    { key: 'month', label: 'ใบส่ง' + mShort, val: curDocs.length, prev: prevDocs.length, vs, unit: 'ใบ', icon: 'doc', ring: recvPct, go: { from: cur.from, to: cur.to, status: '' } },
    { key: 'open', label: 'ยังไม่ได้รับ', val: open.length, unit: 'ใบ', icon: 'clock', warn: open.length > 0, sub: 'ส่งแล้ว รอแนบใบเซ็นรับของ', go: { from: '', to: '', status: '__open' } }
  ];
  const icons = {
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    truck: '<path d="M1 4h14v12H1zM15 9h4l3 3v4h-7"/><circle cx="5.5" cy="18" r="2"/><circle cx="18.5" cy="18" r="2"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  const box = $('#kpis');
  if (box.children.length !== cards.length) {
    box.innerHTML = cards.map((c, i) => '<button class="card kpi rise' + (c.primary ? ' primary' : '') + (c.ring != null ? ' has-ring' : '') + '" style="--i:' + i + '" data-k="' + c.key + '" title="แตะเพื่อดูรายการ">' +
      '<div class="k-top"><span class="k-ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + icons[c.icon] + '</svg></span><span class="k-label"></span></div>' +
      '<div class="k-val num"><span class="v">0</span><span class="k-unit"></span></div><div class="k-delta"></div>' +
      (c.ring != null ? '<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle class="bg" cx="26" cy="26" r="22"/><circle class="fg" cx="26" cy="26" r="22" stroke-dasharray="138.2" stroke-dashoffset="138.2"/><text x="26" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#147050" font-family="Prompt"></text></svg>' : '') + '</button>').join('');
  }
  cards.forEach(c => {
    const el = box.querySelector('[data-k="' + c.key + '"]');
    el._go = c.go; el.classList.toggle('warn', !!c.warn);
    el.querySelector('.k-label').textContent = c.label;
    el.querySelector('.k-unit').textContent = c.unit;
    countUp(el.querySelector('.v'), c.val, v => nf0.format(Math.round(v)));
    const dEl = el.querySelector('.k-delta');
    if (c.prev != null) {
      const diff = c.val - c.prev, pct = c.prev ? Math.round(diff / c.prev * 100) : (c.val ? 100 : 0), cls = diff > 0 ? 'up' : diff < 0 ? 'down' : 'flat';
      dEl.title = isNow && c.key !== 'today' ? 'เทียบกับวันที่ 1–' + Number(T.slice(8)) + ' ของเดือนก่อน' : '';
      dEl.innerHTML = '<span class="delta ' + cls + '">' + (diff > 0 ? '▲ ' : diff < 0 ? '▼ ' : '') + (cls === 'flat' ? 'เท่าเดิม ' : Math.abs(pct) + '% ') + c.vs + '</span>';
    } else dEl.innerHTML = c.sub ? '<div class="k-sub">' + esc(c.sub) + '</div>' : '';
    if (c.ring != null) {
      const fg = el.querySelector('.ring .fg');
      requestAnimationFrame(() => fg.style.strokeDashoffset = 138.2 * (1 - c.ring / 100));
      el.querySelector('.ring text').textContent = c.ring + '%';
      el.title = 'รับแล้ว ' + c.ring + '% ของใบส่งเดือนนี้';
    }
  });

  renderCharts(cur, curDocs);
  const recent = sortDocs(S.docs.filter(d => inR(d, cur.from, cur.to))).slice(0, 6);
  $('#recent').innerHTML = recent.length ? recent.map((d, i) => rowHTML(d, i)).join('') : emptyHTML('ยังไม่มีใบส่งของในเดือนนี้', can('create') ? 'กดปุ่ม + เพื่อสร้างใบแรก' : '');
  $('#seeMonth').onclick = () => openList({ from: cur.from, to: cur.to, status: '', q: '' });
}

function chartReady() { return typeof window.Chart !== 'undefined'; }
window.__chartReady = () => { if (S.me && S.view === 'dashboard') renderDashboard(); };
function renderCharts(cur, curDocs) {
  // ข้อมูล
  const keys = []; for (let d = 1; d <= daysIn(cur.y, cur.m); d++) keys.push(ymd(cur.y, cur.m, d));
  const qBy = {}, cBy = {}; curDocs.forEach(d => { qBy[d.date] = (qBy[d.date] || 0) + d.qty; cBy[d.date] = (cBy[d.date] || 0) + 1; });
  const qty = keys.map(k => qBy[k] || 0), cnt = keys.map(k => cBy[k] || 0);
  $('#trendSub').textContent = 'รวม ' + nf0.format(qty.reduce((a, b) => a + b, 0)) + ' ชิ้น · ' + curDocs.length + ' ใบ';
  const all = S.docs.filter(d => d.date >= cur.from && d.date <= cur.to);
  const sCount = ORDER.map(s => all.filter(d => d.status === s).length);
  countUp($('#donutTotal'), all.length, v => nf0.format(Math.round(v)));
  $('#legend').innerHTML = ORDER.map((s, i) => '<button data-s="' + esc(s) + '"><i style="background:' + HEX[TONE[s]] + '"></i><span>' + esc(s) + '</span><b>' + nf0.format(sCount[i]) + '</b></button>').join('');
  $$('#legend button').forEach(b => b.onclick = () => openList({ status: b.dataset.s, from: cur.from, to: cur.to, q: '' }));
  const top = {}; curDocs.forEach(d => d.items.forEach(it => { const k = it.code || it.name; if (!k) return; top[k] = top[k] || { qty: 0, name: it.name }; top[k].qty += it.qty; }));
  const topArr = Object.entries(top).sort((a, b) => b[1].qty - a[1].qty).slice(0, 10);
  $('#topSub').textContent = Object.keys(top).length + ' รหัสในเดือนนี้';
  $('#topBox').style.height = Math.max(160, topArr.length * 30 + 30) + 'px';

  if (!chartReady()) return;
  $$('[data-wait]').forEach(e => e.remove());
  const T = todayYMD();
  const font = { family: 'Sarabun' }, tip = { backgroundColor: '#06291d', padding: 10, cornerRadius: 10, titleFont: { family: 'Prompt' }, bodyFont: font };
  const anim = REDUCED ? false : { duration: 900, easing: 'easeOutQuart' };
  // 1) แท่งจำนวนชิ้น + เส้นจำนวนใบ
  const ctx = $('#trendChart').getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 270); grad.addColorStop(0, '#22a874'); grad.addColorStop(1, '#147050');
  const colors = keys.map(k => k === T ? '#f2b544' : grad);
  if (S.charts.trend) {
    const c = S.charts.trend; c.data.labels = keys.map(k => String(+k.slice(8))); c.data.datasets[0].data = qty; c.data.datasets[0].backgroundColor = colors; c._keys = keys; c._cnt = cnt; c.update();
  } else {
    S.charts.trend = new Chart(ctx, {
      type: 'bar', data: { labels: keys.map(k => String(+k.slice(8))), datasets: [
        { label: 'ชิ้น', data: qty, backgroundColor: colors, borderRadius: 6, borderSkipped: false, maxBarThickness: 26 }] },
      options: { responsive: true, maintainAspectRatio: false, animation: anim, interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false },
          tooltip: Object.assign({}, tip, { displayColors: false, callbacks: { title: it => fmtDate(S.charts.trend._keys[it[0].dataIndex], { weekday: 'short', day: 'numeric', month: 'short' }), label: it => nf0.format(it.raw) + ' ชิ้น · ' + (S.charts.trend._cnt[it.dataIndex] || 0) + ' ใบ' } }) },
        scales: { x: { grid: { display: false }, ticks: { color: '#6b7f76', font, maxRotation: 0, autoSkip: true, autoSkipPadding: 6 } },
          y: { beginAtZero: true, border: { display: false }, grid: { color: '#edf2ef' }, ticks: { color: '#6b7f76', font, precision: 0, maxTicksLimit: 5 } },
},
        onClick: (e, els) => { if (!els.length) return; const k = S.charts.trend._keys[els[0].index]; openList({ from: k, to: k, status: '', q: '' }); } }
    });
  }
  S.charts.trend._keys = keys; S.charts.trend._cnt = cnt;
  // 2) โดนัทสถานะ
  const empty = !all.length;
  const ds = { data: empty ? [1] : sCount, backgroundColor: empty ? ['#e2ebe6'] : ORDER.map(s => HEX[TONE[s]]), borderWidth: 0, hoverOffset: 6 };
  if (S.charts.status) { S.charts.status.data.labels = empty ? ['ไม่มีข้อมูล'] : ORDER; S.charts.status.data.datasets[0] = ds; S.charts.status.update(); }
  else S.charts.status = new Chart($('#statusChart'), { type: 'doughnut', data: { labels: empty ? ['ไม่มีข้อมูล'] : ORDER, datasets: [ds] },
    options: { cutout: '72%', responsive: true, maintainAspectRatio: false, animation: REDUCED ? false : { animateRotate: true, duration: 1000, easing: 'easeOutQuart' },
      plugins: { legend: { display: false }, tooltip: Object.assign({ enabled: true }, tip) },
      onClick: (e, els) => { if (!els.length || S.charts.status.data.labels[0] === 'ไม่มีข้อมูล') return; const r = monthRange(S.month); openList({ status: ORDER[els[0].index], from: r.from, to: r.to, q: '' }); } } });
  // 3) Top 10 แนวนอน
  const tl = topArr.map(([k]) => k), tq = topArr.map(([, v]) => v.qty);
  const tColors = tq.map((_, i) => i === 0 ? '#147050' : i < 3 ? '#22a874' : '#86dbb5');
  if (S.charts.top) { const c = S.charts.top; c.data.labels = tl; c.data.datasets[0].data = tq; c.data.datasets[0].backgroundColor = tColors; c._names = topArr.map(([, v]) => v.name); c.update(); }
  else {
    S.charts.top = new Chart($('#topChart'), { type: 'bar', data: { labels: tl, datasets: [{ data: tq, backgroundColor: tColors, borderRadius: 6, borderSkipped: false, barThickness: 18 }] },
      options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: REDUCED ? false : { duration: 900, easing: 'easeOutQuart', delay: c => c.type === 'data' ? c.dataIndex * 60 : 0 },
        plugins: { legend: { display: false }, tooltip: Object.assign({}, tip, { displayColors: false, callbacks: { title: it => it[0].label, afterTitle: it => S.charts.top._names[it[0].dataIndex] || '', label: it => nf0.format(it.raw) + ' ชิ้น' } }) },
        scales: { x: { beginAtZero: true, border: { display: false }, grid: { color: '#edf2ef' }, ticks: { color: '#6b7f76', font, precision: 0, maxTicksLimit: 5 } },
          y: { grid: { display: false }, ticks: { color: '#0f241b', font: { family: 'Prompt', size: 12 } } } },
        onClick: (e, els) => { if (!els.length) return; const r = monthRange(S.month); openList({ q: S.charts.top.data.labels[els[0].index], from: r.from, to: r.to, status: '' }); } } });
  }
  S.charts.top._names = topArr.map(([, v]) => v.name);
  if (!topArr.length && !$('#topBox .chart-fallback')) { const f = document.createElement('div'); f.className = 'chart-fallback'; f.style.cssText = 'position:absolute;inset:0'; f.textContent = 'ยังไม่มีการส่งสินค้าในเดือนนี้'; $('#topBox').appendChild(f); }
  if (topArr.length) $$('#topBox .chart-fallback').forEach(e => e.remove());
}

/* ======================= LIST ======================= */
function rowHTML(d, i) {
  const dt = d.date ? parseYMD(d.date) : null;
  return '<button class="card row' + (i < 12 ? ' rise' : '') + '" style="--i:' + Math.min(i, 12) + '" data-id="' + esc(d.id) + '">' +
    (dt ? '<div class="date-chip"><b>' + dt.getDate() + '</b><small>' + dt.toLocaleDateString('th-TH', { month: 'short' }) + '</small></div>' : '') +
    '<div class="r-main"><div class="r-title">' + esc(d.no) + '</div><div class="r-sub">' + esc(custLabel(d)) + ' · ' + d.lines + ' รายการ</div></div>' +
    '<div class="r-end"><span class="r-amt">' + nf0.format(d.qty) + '<small>ชิ้น</small></span>' + badge(d.status) + '</div></button>';
}
function emptyHTML(title, sub, ico) { return '<div class="empty">' + (ico || ICON.doc) + '<b>' + esc(title) + '</b>' + esc(sub || '') + '</div>'; }
function baseFiltered() {
  const f = S.filter, words = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return S.docs.filter(d => (!f.from || d.date >= f.from) && (!f.to || d.date <= f.to) && words.every(w => d._h.includes(w)));
}
function byStatus(rows, s) { return !s ? rows : s === '__open' ? rows.filter(isOpen) : rows.filter(d => d.status === s); }
function renderChips(base) {
  const opts = [['', 'ทั้งหมด'], ['__open', 'ยังไม่ได้รับ']].concat(ORDER.map(s => [s, s]));
  $('#chips').innerHTML = opts.map(([v, l]) => '<button class="chip" data-v="' + esc(v) + '" aria-pressed="' + (S.filter.status === v) + '">' + esc(l) + '<em>' + byStatus(base, v).length + '</em></button>').join('');
}
function renderList() {
  const base = baseFiltered(), rows = sortDocs(byStatus(base, S.filter.status)), show = rows.slice(0, S.shown);
  renderChips(base);
  $('#resultCount').innerHTML = 'พบ <b>' + nf0.format(rows.length) + '</b> ใบ';
  $('#resultSum').innerHTML = 'รวม <b>' + nf0.format(rows.reduce((a, d) => a + (isValid(d) ? d.qty : 0), 0)) + '</b> ชิ้น <small>(ไม่นับร่าง/ยกเลิก)</small>';
  const box = $('#listBox');
  if (!show.length) box.innerHTML = emptyHTML(S.docs.length ? 'ไม่พบใบส่งของที่ตรงเงื่อนไข' : 'ยังไม่มีใบส่งของ', S.docs.length ? 'ลองเปลี่ยนคำค้นหรือล้างตัวกรอง' : (can('create') ? 'กดปุ่ม + เพื่อสร้างใบแรก' : ''));
  else if (WIDE.matches) {
    const th = (k, l, cls) => '<th' + (k ? ' data-sort="' + k + '"' : '') + ' class="' + (cls || '') + (S.sort.k === k ? ' on' : '') + '">' + l + (k ? '<span class="ar">' + (S.sort.k === k ? (S.sort.d > 0 ? '▲' : '▼') : '↕') + '</span>' : '') + '</th>';
    box.innerHTML = '<div class="card tbl-wrap"><table class="tbl"><thead><tr>' + th('no', 'เลขที่') + th('date', 'วันที่') + th('customer', 'ลูกค้า') + th('lines', 'รายการ', 'r') + th('qty', 'จำนวนชิ้น', 'r') + th('status', 'สถานะ') + th('', 'ผู้ส่งของ') + '</tr></thead><tbody>' +
      show.map((d, i) => '<tr data-id="' + esc(d.id) + '" style="animation-delay:' + Math.min(i, 15) * 18 + 'ms"><td class="no">' + esc(d.no) + '</td><td>' + fmtDate(d.date) + '</td><td class="cust" title="' + esc(custLabel(d)) + '">' + esc(custLabel(d)) + '</td><td class="r">' + d.lines + '</td><td class="r num">' + nf0.format(d.qty) + '</td><td>' + badge(d.status) + '</td><td class="muted">' + esc(nameOf(d.sentBy) || '-') + '</td></tr>').join('') + '</tbody></table></div>';
  } else box.innerHTML = '<div class="list">' + show.map((d, i) => rowHTML(d, i)).join('') + '</div>';
  $('#more').hidden = rows.length <= S.shown;
  $('#q').value = S.filter.q; $('#qClr').hidden = !S.filter.q; $('#from').value = S.filter.from; $('#to').value = S.filter.to;
}
function openList(f) { Object.assign(S.filter, f); S.shown = 30; setView('list'); }

/* ======================= TASKS ======================= */
const ACT = {
  send: { label: 'ส่งแล้ว', ico: 'send', cls: 'btn-primary' },
  receive: { label: 'แนบใบเซ็น', ico: 'cam', cls: 'btn-accent' }, edit: { label: 'แก้ไข', ico: 'edit', cls: 'btn-ghost' }
};
function renderTasks() {
  const groups = tasks().filter(g => g.list.length);
  $('#tasksBox').innerHTML = !groups.length ? '<div class="card" style="margin-top:14px">' + emptyHTML('ไม่มีงานค้าง', 'ทุกใบดำเนินการเรียบร้อยแล้ว', ICON.done) + '</div>' :
    groups.map((g, gi) => '<div class="task-group rise" style="--i:' + gi + '"><h3>' + esc(g.title) + '<em>' + g.list.length + '</em></h3><div class="list">' +
      g.list.slice(0, 50).map(d => {
        const a = ACT[g.act];
        return '<div class="card task"><div class="r-main" data-open="' + esc(d.id) + '" role="button" tabindex="0"><div class="r-title">' + esc(d.no) + ' <span style="font-weight:500;color:var(--muted);font-size:13px">· ' + fmtDate(d.date) + '</span></div>' +
          '<div class="r-sub">' + esc(custLabel(d)) + ' · ' + nf0.format(d.qty) + ' ชิ้น</div>' + '</div>' +
          '<button class="btn ' + a.cls + '" data-act="' + g.act + '" data-id="' + esc(d.id) + '">' + ICON[a.ico].replace(/22/g, '18') + a.label + '</button></div>';
      }).join('') + '</div></div>').join('');
}

/* ======================= SHEETS ======================= */
let lastFocus = null;
function openSheet(id) {
  lastFocus = document.activeElement;
  $('#' + id + 'Backdrop').classList.add('open'); $('#' + id + 'Sheet').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeSheet(id) {
  const sh = $('#' + id + 'Sheet'); if (!sh || !sh.classList.contains('open')) return;
  $('#' + id + 'Backdrop').classList.remove('open'); sh.classList.remove('open');
  if (id === 'detail') S.detail = null;
  if (id === 'form') S.form = null;
  if (!$$('.sheet.open').length) document.body.style.overflow = '';
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
}
async function tryCloseForm() {
  if (S.form && S.form.dirty && !(await confirmBox('ทิ้งการแก้ไข?', 'ข้อมูลที่กรอกไว้ยังไม่ได้บันทึก', 'ทิ้ง', true))) return;
  closeSheet('form');
}

/* ---------- Dialog กลางจอ (ยืนยัน / เหตุผล / ฟอร์มเล็ก) ---------- */
let DLG = null;
function dialog(o) {
  return new Promise(res => {
    if (DLG) closeDlg(null);
    $('#dlgTitle').textContent = o.title; $('#dlgBody').innerHTML = o.body || '';
    $('#dlgIco').className = 'c-ico' + (o.danger ? ' red' : ''); $('#dlgIco').innerHTML = o.icon || (o.danger ? ICON.trash : ICON.q);
    const yes = $('#dlgYes'), no = $('#dlgNo');
    yes.textContent = o.ok || 'ตกลง'; yes.className = 'btn ' + (o.danger ? 'btn-danger' : 'btn-primary'); yes.style.cssText = o.danger ? 'background:var(--danger);color:#fff' : '';
    yes.hidden = o.ok === false; no.textContent = o.cancel || 'ยกเลิก';
    DLG = { res, o };
    $('#dlgBackdrop').classList.add('open'); $('#dlg').classList.add('open');
    setTimeout(() => { const f = $('#dlgBody input:not([type=checkbox]),#dlgBody textarea,#dlgBody select'); (f || no).focus(); }, 60);
    if (o.onOpen) o.onOpen($('#dlgBody'));
  });
}
function closeDlg(v) { if (!DLG) return; const r = DLG.res; DLG = null; $('#dlgBackdrop').classList.remove('open'); $('#dlg').classList.remove('open'); r(v); }
async function dlgYes() {
  if (!DLG) return; const o = DLG.o;
  if (!o.onOk) return closeDlg(true);
  const btn = $('#dlgYes');
  try { busy(btn, true); const v = await o.onOk($('#dlgBody')); busy(btn, false); if (v !== undefined && v !== false) closeDlg(v); }
  catch (e) { busy(btn, false); const er = $('#dlgBody .err.main'); if (er) er.textContent = e.message; else toast(e.message, 'err'); }
}
function confirmBox(title, text, ok, danger, icon) { return dialog({ title, body: '<p>' + esc(text) + '</p>', ok, danger, icon }); }
function reasonBox(title, text, ok, danger) {
  return dialog({ title, danger, ok, icon: danger ? ICON.ban : ICON.back,
    body: '<p>' + esc(text) + '</p><div class="field"><textarea id="dlgReason" maxlength="300" placeholder="พิมพ์เหตุผล…"></textarea><div class="err main"></div></div>',
    onOk: b => { const v = $('#dlgReason', b).value.trim(); if (!v) { $('#dlgReason', b).classList.add('invalid'); throw new Error('กรุณาระบุเหตุผล'); } return v; } });
}

/* ======================= PHOTO ======================= */
function shrink(file, max, q) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', q));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('อ่านไฟล์รูปไม่ได้')); };
    img.src = url;
  });
}
function pickPhoto(target) { S.pick = target; const inp = $('#pickFile'); inp.value = ''; inp.click(); }
async function onPicked(e) {
  const file = e.target.files && e.target.files[0], t = S.pick; S.pick = null;
  if (!file || !t) return;
  try {
    if (t.type === 'item') {
      const it = S.form && S.form.items.find(x => x.key === t.key); if (!it) return;
      it.preview = await shrink(file, 320, .82); it.photo = ''; it.err = false; S.form.dirty = true;
      it.up = call('uploadPhoto', it.preview, it.code || 'item').then(id => { it.photo = id; it.up = null; paintPhoto(it); }).catch(er => { it.up = null; it.err = true; paintPhoto(it); toast('อัปโหลดรูปไม่สำเร็จ แตะรูปเพื่อลองใหม่\n' + er.message, 'err'); });
      paintPhoto(it);
    } else if (t.type === 'proof') t.cb(await shrink(file, 1400, .72));
  } catch (er) { toast(er.message, 'err'); }
}
function photoInner(it) {
  const src = it.preview || thumb(it.photo, 200);
  return (src ? '<img src="' + esc(src) + '" alt="" onerror="this.remove()">' : ICON.cam + '<span style="position:absolute;bottom:7px;left:0;right:0">ถ่าย/เลือกรูป</span>') +
    (it.up ? '<span class="ph-st"><span class="spinner"></span></span>' : '') + (it.err ? '<span class="ph-st" style="color:var(--danger)">ลองใหม่</span>' : '');
}
function paintPhoto(it) { const el = $('#formBody .ph[data-key="' + it.key + '"]'); if (!el) return; el.className = 'ph' + (it.preview || it.photo ? ' has' : '') + (it.err ? ' bad' : ''); el.innerHTML = photoInner(it); }
function lightbox(src) { if (!src) return; $('#lbImg').src = src; $('#lb').classList.add('open'); }

/* ======================= FORM ======================= */
function newItem(src) { return Object.assign({ key: uid(), code: '', name: '', qty: 1, unit: 'EACH', photo: '', preview: '', up: null, err: false }, src || {}); }
function openForm(doc, copy) {
  if (!can(copy || !doc ? 'create' : 'edit', copy ? null : doc)) return toast('คุณไม่มีสิทธิ์ทำรายการนี้', 'err');
  const custs = S.customers.filter(c => c.active);
  const f = S.form = {
    id: doc && !copy ? doc.id : '', updatedAt: doc && !copy ? doc.updatedAt : '', status: doc && !copy ? doc.status : ST.DRAFT,
    date: doc && !copy ? doc.date : todayYMD(), customer: doc ? doc.customer : '', branch: doc ? doc.branch : '', address: doc ? doc.address : '', note: doc ? doc.note : '',
    items: doc ? doc.items.map(i => newItem({ code: i.code, name: i.name, qty: i.qty, unit: i.unit, photo: i.photo })) : [newItem()], dirty: !!copy
  };
  const match = custs.find(c => c.name === f.customer && (c.branch || '') === (f.branch || ''));
  f.custId = match ? match.id : (f.customer ? '__other' : (custs.length === 1 ? custs[0].id : ''));
  if (!doc && f.custId && f.custId !== '__other') { const c = custs.find(x => x.id === f.custId); f.customer = c.name; f.branch = c.branch; f.address = c.address; }
  $('#formTitle').textContent = doc && !copy ? 'แก้ไข ' + doc.no : copy ? 'สร้างใบใหม่ (คัดลอกจาก ' + doc.no + ')' : 'สร้างใบส่งของ';
  const canSend = f.status === ST.DRAFT && can('send', { status: ST.DRAFT });
  $('#saveSend').hidden = !canSend; $('#saveDraft').textContent = f.status === ST.DRAFT ? 'บันทึกร่าง' : 'บันทึกการแก้ไข';
  $('#saveDraft').className = 'btn ' + (canSend ? 'btn-ghost' : 'btn-primary');
  renderForm(); openSheet('form');
  if (WIDE.matches && !doc) setTimeout(() => { const el = $('#f_cust'); el && el.focus(); }, 350);
}
function renderForm() {
  const f = S.form, custs = S.customers.filter(c => c.active);
  const other = f.custId === '__other';
  $('#formBody').innerHTML =
    '<div class="f-grid">' +
    '<div class="field" data-f="date"><label for="f_date">วันที่ส่งของ<span class="req">*</span></label><input id="f_date" type="date" value="' + esc(f.date) + '"></div>' +
    '<div class="field" data-f="cust"><label for="f_cust">ลูกค้า / ปลายทาง<span class="req">*</span></label><select id="f_cust"><option value="">— เลือกลูกค้า —</option>' +
      custs.map(c => '<option value="' + esc(c.id) + '"' + (c.id === f.custId ? ' selected' : '') + '>' + esc(c.name + (c.branch ? ' (' + c.branch + ')' : '')) + '</option>').join('') +
      '<option value="__other"' + (other ? ' selected' : '') + '>อื่น ๆ (พิมพ์เอง)</option></select></div>' +
    (other ? '<div class="field" data-f="cname"><label for="f_cname">ชื่อลูกค้า<span class="req">*</span></label><input id="f_cname" value="' + esc(f.customer) + '" autocomplete="off"></div>' +
      '<div class="field"><label for="f_branch">รหัสสาขา</label><input id="f_branch" value="' + esc(f.branch) + '" autocomplete="off" placeholder="เช่น GZ"></div>' : '') +
    '<div class="field full"><label for="f_addr">ที่อยู่</label><textarea id="f_addr" rows="2">' + esc(f.address) + '</textarea></div>' +
    '<div class="field full"><label for="f_note">หมายเหตุ</label><textarea id="f_note" rows="2" placeholder="เช่น ส่ง GZ 5 ไร่ สับเปลี่ยนรถ FG">' + esc(f.note) + '</textarea></div></div>' +
    '<div class="sec-h"><h3>รายการสินค้า</h3><small id="f_sum"></small></div><div id="f_items"></div>' +
    '<button type="button" class="add-line" id="addLine">' + ICON.plus + 'เพิ่มรายการ</button><div class="err" id="f_err" style="margin-top:10px;white-space:pre-line"></div>';
  renderItems();
}
function renderItems() {
  const f = S.form;
  $('#f_items').innerHTML = f.items.map((it, i) =>
    '<div class="ie" data-key="' + it.key + '"><span class="ie-n">' + (i + 1) + '</span>' +
    '<button type="button" class="ph' + (it.preview || it.photo ? ' has' : '') + '" data-key="' + it.key + '" aria-label="รูปสินค้าบรรทัด ' + (i + 1) + '">' + photoInner(it) + '</button>' +
    '<div class="ie-f"><input class="in code" data-k="code" value="' + esc(it.code) + '" placeholder="รหัสสินค้า" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="รหัสสินค้า">' +
    '<input class="in nm" data-k="name" value="' + esc(it.name) + '" placeholder="รายการ เช่น พลาสติกครอบไฟหน้า สีแดง" autocomplete="off" aria-label="รายการ">' +
    '<div class="qty"><button type="button" data-q="-1" aria-label="ลด">−</button><input data-k="qty" inputmode="decimal" value="' + esc(it.qty) + '" aria-label="จำนวน"><button type="button" data-q="1" aria-label="เพิ่ม">+</button></div>' +
    '<input class="in unit" data-k="unit" value="' + esc(it.unit) + '" list="unitList" placeholder="หน่วย" autocomplete="off" aria-label="หน่วย">' +
    '<button type="button" class="del" aria-label="ลบบรรทัด"' + (f.items.length < 2 ? ' disabled style="opacity:.35"' : '') + '>' + ICON.trash + '</button></div></div>').join('');
  formSum();
}
function formSum() { const f = S.form; $('#f_sum').textContent = f.items.length + ' รายการ · รวม ' + nf.format(f.items.reduce((a, i) => a + (Number(i.qty) || 0), 0)) + ' ชิ้น'; }
function onFormInput(e) {
  const f = S.form; if (!f) return; f.dirty = true;
  const t = e.target; t.classList.remove('invalid'); if ($('#f_err')) $('#f_err').textContent = ''; const fw = t.closest('.field'); if (fw) fw.classList.remove('invalid');
  const ie = t.closest('.ie');
  if (ie && t.dataset.k) { const it = f.items.find(x => x.key === ie.dataset.key); it[t.dataset.k] = t.dataset.k === 'qty' ? t.value.replace(/[^\d.]/g, '') : t.value; if (t.dataset.k === 'qty') formSum(); return; }
  if (t.id === 'f_date') f.date = t.value;
  else if (t.id === 'f_cname') f.customer = t.value;
  else if (t.id === 'f_branch') f.branch = t.value;
  else if (t.id === 'f_addr') f.address = t.value;
  else if (t.id === 'f_note') f.note = t.value;
  else if (t.id === 'f_cust') {
    if (e.type !== 'change') return;
    f.custId = t.value;
    const c = S.customers.find(x => x.id === t.value);
    if (c) { f.customer = c.name; f.branch = c.branch; f.address = c.address; }
    else if (t.value === '__other') { f.customer = ''; f.branch = ''; }
    renderForm();
    if (t.value === '__other') $('#f_cname').focus();
  }
}
function onFormClick(e) {
  const f = S.form; if (!f) return;
  if (e.target.closest('#addLine')) {
    const last = f.items[f.items.length - 1];
    f.items.push(newItem({ unit: last ? last.unit : 'EACH' })); f.dirty = true; renderItems();
    const el = $('#f_items .ie:last-child .code'); el.focus(); el.scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' }); return;
  }
  const ie = e.target.closest('.ie'); if (!ie) return;
  const it = f.items.find(x => x.key === ie.dataset.key);
  if (e.target.closest('.ph')) return pickPhoto({ type: 'item', key: it.key });
  const q = e.target.closest('[data-q]');
  if (q) { it.qty = Math.max(1, (Number(it.qty) || 0) + Number(q.dataset.q)); ie.querySelector('[data-k="qty"]').value = it.qty; f.dirty = true; formSum(); return; }
  if (e.target.closest('.del') && f.items.length > 1) {
    ie.style.transition = 'opacity .2s,transform .2s'; ie.style.opacity = 0; ie.style.transform = 'translateX(30px)';
    setTimeout(() => { f.items = f.items.filter(x => x !== it); f.dirty = true; renderItems(); }, REDUCED ? 0 : 180);
  }
}
function validateForm() {
  const f = S.form, errs = []; let first = null;
  const bad = (el, msg) => { if (el) { el.classList.add('invalid'); const fw = el.closest('.field'); if (fw) fw.classList.add('invalid'); first = first || el; } if (msg) errs.push(msg); };
  if (!f.date) bad($('#f_date'), 'กรุณาเลือกวันที่');
  if (!f.custId) bad($('#f_cust'), 'กรุณาเลือกลูกค้า');
  if (f.custId === '__other' && !String(f.customer).trim()) bad($('#f_cname'), 'กรุณากรอกชื่อลูกค้า');
  f.items.forEach((it, i) => {
    const ie = $('#f_items .ie[data-key="' + it.key + '"]');
    if (!String(it.code).trim()) bad(ie.querySelector('.code'), 'บรรทัด ' + (i + 1) + ': กรอกรหัสสินค้า');
    if (!String(it.name).trim()) bad(ie.querySelector('.nm'), 'บรรทัด ' + (i + 1) + ': กรอกรายการ');
    if (!(Number(it.qty) > 0)) bad(ie.querySelector('[data-k="qty"]'), 'บรรทัด ' + (i + 1) + ': จำนวนต้องมากกว่า 0');
  });
  $('#f_err').textContent = errs.slice(0, 4).join('\n') + (errs.length > 4 ? '\n…และอีก ' + (errs.length - 4) + ' จุด' : '');
  if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' }); }
  return !errs.length;
}
async function submitForm(e) {
  e.preventDefault();
  const f = S.form; if (!f) return;
  const send = e.submitter ? e.submitter.dataset.mode === 'send' : !!S.sendMode;
  if (!validateForm()) return;
  const btn = send ? $('#saveSend') : $('#saveDraft');
  $$('#formSheet .sheet-f .btn').forEach(b => b.disabled = true);
  try {
    const pending = f.items.filter(i => i.up).map(i => i.up);
    if (pending.length) { busy(btn, true, 'กำลังอัปโหลดรูป…'); await Promise.all(pending); }
    if (f.items.some(i => i.err)) throw new Error('มีรูปที่อัปโหลดไม่สำเร็จ แตะรูปที่มีกรอบแดงเพื่อลองใหม่ หรือเปลี่ยนรูป');
    busy(btn, true, 'กำลังบันทึก…');
    const saved = upsertDoc(await call('saveDoc', {
      id: f.id, updatedAt: f.updatedAt, date: f.date, customer: f.customer.trim(), branch: (f.branch || '').trim(), address: f.address.trim(), note: f.note.trim(), send,
      items: f.items.map(i => ({ code: i.code.trim().toUpperCase(), name: i.name.trim(), qty: Number(i.qty), unit: (i.unit || 'EACH').trim(), photo: i.photo }))
    }));
    const wasNew = !f.id;
    f.dirty = false; closeSheet('form');
    toast(saved.status === ST.SENT && send ? 'บันทึกและส่ง ' + saved.no + ' แล้ว' : wasNew ? 'สร้าง ' + saved.no + ' แล้ว' : 'บันทึก ' + saved.no + ' แล้ว');
    renderView(); openDetail(saved.id);
  } catch (err) { if (!err.auth) toast(err.message || 'บันทึกไม่สำเร็จ', 'err'); }
  finally { busy(btn, false); $$('#formSheet .sheet-f .btn').forEach(b => b.disabled = false); }
}

/* ======================= DETAIL ======================= */
function openDetail(id) {
  const d = S.docs.find(x => x.id === id); if (!d) return;
  S.detail = d; renderDetail();
  if (!$('#detailSheet').classList.contains('open')) openSheet('detail');
}
function renderDetail() {
  const d = S.detail; if (!d) return;
  $('#detailTitle').textContent = d.no;
  const steps = [
    { s: ST.DRAFT, l: 'สร้าง', by: d.createdBy, at: d.createdAt }, { s: ST.SENT, l: 'ส่งแล้ว', by: d.sentBy, at: d.sentAt },
    { s: ST.RECEIVED, l: 'รับแล้ว', by: d.receivedBy, at: d.receivedAt }];
  const lvl = d.status === ST.CANCELLED ? -1 : ORDER.indexOf(d.status);
  const tl = '<div class="tl">' + steps.map((x, i) => '<div class="tl-s' + (i <= lvl ? ' done' : '') + (i === lvl + 1 && lvl >= 0 && lvl < steps.length - 1 ? ' cur' : '') + '"><div class="tl-dot">' + (i <= lvl ? ICON.check.replace(/18/g, '14') : '<b style="font-size:12px;color:inherit">' + (i + 1) + '</b>') + '</div><b>' + x.l + '</b><small>' + (i <= lvl && x.at ? esc(nameOf(x.by)) + '<br>' + fmtDT(x.at, true) : (i === lvl + 1 && lvl >= 0 ? 'รอดำเนินการ' : '')) + '</small></div>').join('') + '</div>';
  const alerts = (d.status === ST.CANCELLED ? '<div class="note-warn note-red">' + ICON.ban + '<div><b>ยกเลิกแล้ว</b> โดย ' + esc(nameOf(d.cancelBy)) + ' · ' + fmtDT(d.cancelAt) + '<br>เหตุผล: ' + esc(d.cancelReason) + '</div></div>' : '');
  $('#detailBody').innerHTML =
    '<div class="d-head">' + badge(d.status) + '<span class="d-cust">' + esc(custLabel(d)) + '</span></div>' + alerts + tl +
    '<dl class="info"><dt>วันที่</dt><dd>' + fmtDate(d.date, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) + '</dd>' +
    '<dt>ที่อยู่</dt><dd>' + esc(d.address || '-') + '</dd>' + (d.note ? '<dt>หมายเหตุ</dt><dd>' + esc(d.note) + '</dd>' : '') + '</dl>' +
    '<div class="items">' + d.items.map(it => '<div class="it"><div class="th' + (it.photo ? ' click" data-zoom="' + esc(it.photo) : '') + '">' + (it.photo ? '<img loading="lazy" src="' + esc(thumb(it.photo, 160)) + '" alt="" onerror="this.remove()">' : ICON.img) + '</div>' +
      '<div class="it-m"><b>' + esc(it.code) + '</b><span>' + esc(it.name) + '</span></div><div class="it-q">' + nf.format(it.qty) + '<small>' + esc(it.unit) + '</small></div></div>').join('') +
    '<div class="it-total"><span>' + d.lines + ' รายการ</span><span class="num">รวม ' + nf.format(d.qty) + ' ชิ้น</span></div></div>' +
    (d.proof ? '<button class="proof" data-zoom="' + esc(d.proof) + '"><span class="th"><img src="' + esc(thumb(d.proof, 160)) + '" alt="" onerror="this.remove()"></span><span><b>ใบส่งของที่ผู้รับเซ็นแล้ว</b><br><small style="color:var(--muted)">แตะเพื่อดูรูปขนาดใหญ่</small></span></button>' : '') +
    '<div class="meta">สร้างโดย ' + esc(nameOf(d.createdBy)) + ' · ' + fmtDT(d.createdAt) + (d.updatedAt && d.updatedAt !== d.createdAt ? '<br>แก้ไขล่าสุดโดย ' + esc(nameOf(d.updatedBy)) + ' · ' + fmtDT(d.updatedAt) : '') + '</div>';
  // ปุ่มด้านล่าง: ปุ่มหลักตามสถานะ + พิมพ์ + เมนูเพิ่มเติม
  const main = ['send', 'receive'].find(a => can(a, d));
  const more = moreActions(d);
  $('#detailFoot').innerHTML = (more.length ? '<button class="btn btn-line sq" data-more aria-label="ตัวเลือกเพิ่มเติม">' + ICON.more + '</button>' : '') +
    '<button class="btn btn-ghost" data-act="print">' + ICON.print + 'พิมพ์</button>' +
    (can('edit', d) ? '<button class="btn btn-ghost" data-act="edit">' + ICON.edit + 'แก้ไข</button>' : '') +
    (main ? '<button class="btn ' + ACT[main].cls + ' grow" data-act="' + main + '">' + ICON[ACT[main].ico].replace(/22/g, '18') + (main === 'send' ? 'ยืนยันส่งแล้ว' : 'รับแล้ว') + '</button>' : '');
}
function moreActions(d) {
  const a = [];
  if (can('create')) a.push(['copy', 'สร้างใบใหม่จากใบนี้ (คัดลอกรายการ)', ICON.copy]);
  if (can('delete', d)) a.push(['delete', 'ลบใบร่างนี้', ICON.trash, 1]);
  if (can('cancel', d)) a.push(['cancel', 'ยกเลิกใบส่งของ', ICON.ban, 1]);
  return a;
}
async function showMore(d) {
  const v = await dialog({ title: d.no, icon: ICON.more, ok: false, cancel: 'ปิด',
    body: '<div class="menu-list">' + moreActions(d).map(([k, l, ic, red]) => '<button data-m="' + k + '"' + (red ? ' class="red"' : '') + '>' + ic + l + '</button>').join('') + '</div>',
    onOpen: b => b.onclick = e => { const m = e.target.closest('[data-m]'); if (m) closeDlg(m.dataset.m); } });
  if (v) doAction(v, d);
}
async function doAction(act, d, btn) {
  if (!d) return;
  if (act === 'edit') return d.status === ST.DRAFT || await confirmBox('แก้ไขใบที่ ' + d.status + '?', 'ใบนี้ส่งไปแล้ว ถ้าแก้ไขต้องพิมพ์ใบใหม่ให้ตรงกัน', 'แก้ไข', false, ICON.edit) ? (closeSheet('detail'), openForm(d)) : 0;
  if (act === 'copy') { closeSheet('detail'); return openForm(d, true); }
  if (act === 'print') return printDoc(d);
  let extra = { updatedAt: d.updatedAt }, fn = 'setStatus', okMsg = '';
  if (act === 'send') { if (!await confirmBox('ยืนยันส่ง ' + d.no + '?', custLabel(d) + ' · ' + d.lines + ' รายการ · ' + nf.format(d.qty) + ' ชิ้น\nหลังส่งแล้วพนักงานจะแก้ไขไม่ได้', 'ส่งแล้ว', false, ICON.send)) return; okMsg = 'ส่ง ' + d.no + ' แล้ว'; }
  else if (act === 'cancel') { const r = await reasonBox('ยกเลิก ' + d.no + '?', 'เลขที่นี้จะไม่ถูกใช้ซ้ำ และยังเก็บประวัติไว้', 'ยกเลิกใบนี้', true); if (!r) return; extra.reason = r; okMsg = 'ยกเลิก ' + d.no + ' แล้ว'; }
  else if (act === 'receive') { const p = await receiveBox(d); if (!p) return; extra.proof = p; okMsg = 'บันทึกรับของ ' + d.no + ' แล้ว'; }
  else if (act === 'delete') { if (!await confirmBox('ลบ ' + d.no + '?', 'ใบร่างจะถูกลบถาวร กู้คืนไม่ได้', 'ลบ', true)) return; fn = 'deleteDoc'; }
  else return;
  busy(btn, true);
  try {
    if (fn === 'deleteDoc') { await call('deleteDoc', d.id); S.docs = S.docs.filter(x => x.id !== d.id); closeSheet('detail'); toast('ลบ ' + d.no + ' แล้ว'); }
    else { const r = upsertDoc(await call('setStatus', d.id, act, extra)); toast(okMsg); if (S.detail && S.detail.id === r.id) { S.detail = r; renderDetail(); } }
    renderView();
  } catch (e) { if (!e.auth) toast(e.message, 'err'); }
  finally { busy(btn, false); }
}
function receiveBox(d) {
  let data = '', id = '', up = null;
  return dialog({ title: 'รับแล้ว · ' + d.no, icon: ICON.cam, ok: 'ยืนยันรับแล้ว',
    body: '<p>ถ่ายรูปใบส่งของที่ผู้รับเซ็นแล้ว เพื่อเก็บเป็นหลักฐาน</p><button type="button" class="big-ph" id="rcvPh">' + ICON.cam + '<span style="display:block;margin-top:4px">แตะเพื่อถ่าย/เลือกรูป</span></button><div class="err main"></div>',
    onOpen: b => $('#rcvPh', b).onclick = () => pickPhoto({ type: 'proof', cb: url => {
      data = url; id = ''; const ph = $('#rcvPh'); if (!ph) return;
      ph.innerHTML = '<img src="' + url + '" alt=""><span class="ph-st" style="position:absolute;inset:0;display:grid;place-items:center;background:rgba(255,255,255,.6)"><span class="spinner" style="border-color:var(--g-100);border-top-color:var(--g-700)"></span></span>';
      up = call('uploadPhoto', url, 'proof_' + d.no).then(x => { id = x; up = null; const s = $('#rcvPh .ph-st'); s && s.remove(); }).catch(e => { up = null; data = ''; const er = $('#dlgBody .err.main'); if (er) er.textContent = 'อัปโหลดไม่สำเร็จ: ' + e.message; });
    } }),
    onOk: async () => { if (!data) throw new Error('กรุณาถ่ายหรือเลือกรูปใบเซ็นก่อน'); if (up) await up; if (!id) throw new Error('อัปโหลดรูปไม่สำเร็จ ลองเลือกรูปใหม่'); return id; } });
}

/* ======================= PRINT ======================= */
function printDoc(d) {
  const st = S.settings, rows = d.items.slice(), minRows = 10;
  while (rows.length < minRows) rows.push(null);
  const createdDate = d.createdAt ? fmtDate(isoToYMD(d.createdAt)) : '';
  const hasImg = d.items.some(i => i.photo);
  $('#print').innerHTML =
    (d.status === ST.DRAFT ? '<div class="pv-wm">ร่าง</div>' : d.status === ST.CANCELLED ? '<div class="pv-wm">ยกเลิก</div>' : '') +
    '<div class="pv-head"><div class="pv-logos"><img src="' + LOGO_LM + '" alt="LIFE\'S MOVING"><img src="' + LOGO_EM + '" alt="EM"></div>' +
    '<div class="pv-co"><b>' + esc(st.companyName) + '</b><span>' + esc(st.companyAddress) + '</span><span>โทร. ' + esc(st.companyPhone) + ' &nbsp; เลขประจำตัวผู้เสียภาษีอากร ' + esc(st.companyTaxId) + '</span></div></div>' +
    '<div class="pv-title"><span class="sp"></span><h1>' + esc(st.docTitle || 'ใบส่งของ') + '</h1><span class="no">เลขที่ <b>' + esc(d.no) + '</b></span></div>' +
    '<div class="pv-info"><div><span class="lab">ชื่อ</span>' + esc(custLabel(d)) + '</div><div><span class="lab">วันที่</span>' + fmtDate(d.date, { day: 'numeric', month: 'short', year: 'numeric' }) + '</div>' +
    '<div style="grid-column:1/-1"><span class="lab">ที่อยู่</span>' + esc(d.address || '') + '</div></div>' +
    '<table class="pv-tbl"><thead><tr><th style="width:44px">ลำดับ</th><th style="width:130px">รหัสสินค้า</th><th>รายการ</th>' + (hasImg ? '<th style="width:78px">รูป</th>' : '') + '<th style="width:62px">จำนวน</th><th style="width:62px">หน่วย</th></tr></thead><tbody>' +
    rows.map((it, i) => it ? '<tr><td class="c">' + (i + 1) + '</td><td class="c">' + esc(it.code) + '</td><td>' + esc(it.name) + '</td>' + (hasImg ? '<td class="img">' + (it.photo ? '<img src="' + esc(thumb(it.photo, 200)) + '" alt="">' : '') + '</td>' : '') + '<td class="c">' + nf.format(it.qty) + '</td><td class="c">' + esc(it.unit) + '</td></tr>'
      : '<tr><td></td><td></td><td></td>' + (hasImg ? '<td></td>' : '') + '<td></td><td></td></tr>').join('') +
    '<tr><td colspan="' + (hasImg ? 4 : 3) + '" style="text-align:right;font-weight:600">รวม</td><td class="c" style="font-weight:600">' + nf.format(d.qty) + '</td><td></td></tr></tbody></table>' +
    '<div class="pv-note"><b>หมายเหตุ</b> ' + esc(d.note || '') + '</div>' +
    '<div class="pv-sign"><div><div class="nm">' + esc(nameOf(d.createdBy) || '') + '</div>ผู้สร้าง<div class="dt">วันที่ <span>' + createdDate + '</span></div></div>' +
    '<div><div class="nm"></div>ผู้ส่งของ<div class="dt">วันที่ <span></span></div></div>' +
    '<div><div class="nm"></div>ผู้รับของ<div class="dt">วันที่ <span></span></div></div></div>' +
    '<div class="pv-foot"><span>' + esc(d.no) + ' · ' + esc(d.status) + '</span><span>พิมพ์เมื่อ ' + fmtDT(new Date().toISOString()) + '</span></div>';
  const imgs = $$('#print img');
  toast('กำลังเตรียมหน้าพิมพ์…');
  Promise.race([Promise.all(imgs.map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; }))), new Promise(r => setTimeout(r, 3000))])
    .then(() => setTimeout(() => window.print(), 80));
}

/* ======================= SETTINGS ======================= */
function renderSettings() {
  const admin = S.me.role === 'admin';
  const tabs = [['me', 'บัญชีของฉัน']].concat(admin ? [['users', 'ผู้ใช้'], ['customers', 'ลูกค้า'], ['company', 'หัวกระดาษ']] : []);
  if (!tabs.some(t => t[0] === S.setTab)) S.setTab = 'me';
  $('#setTabs').hidden = !admin;
  $('#setTabs').innerHTML = tabs.map(([k, l]) => '<button class="chip" data-tab="' + k + '" aria-pressed="' + (S.setTab === k) + '">' + l + '</button>').join('');
  const box = $('#setBox'), me = S.me;
  if (S.setTab === 'me') {
    box.innerHTML = '<div class="card set-card rise"><div class="profile"><span class="avatar">' + esc(initial(me.name)) + '</span><div><b>' + esc(me.name) + '</b><span style="color:var(--muted)">' + esc(ROLES[me.role]) + ' · ' + esc(me.username) + '</span></div></div>' +
      '<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap"><button class="btn btn-ghost" id="chPin">' + ICON.key.replace(/22/g, '18') + 'เปลี่ยน PIN</button><button class="btn btn-danger" data-logout>ออกจากระบบ</button></div></div>' +
      '<div class="card set-card rise" style="--i:1"><b style="font-family:var(--font-head)">สิทธิ์ของ' + esc(ROLES[me.role]) + '</b><ul style="margin:8px 0 0;padding-left:20px;color:var(--ink-2)">' +
      ({ admin: '<li>ทำได้ทุกอย่าง รวมถึงแก้ไขใบที่ส่งแล้ว และยกเลิกเอกสาร</li><li>จัดการผู้ใช้ ลูกค้า และหัวกระดาษ</li>', staff: '<li>สร้าง แก้ไข ลบใบร่าง และพิมพ์</li><li>กด "ส่งแล้ว" และแนบรูปใบเซ็นเมื่อลูกค้ารับของ</li>' })[me.role] + '</ul></div>';
  } else if (S.setTab === 'users') {
    box.innerHTML = '<div class="card rise" style="margin-top:10px;overflow:hidden">' + S.users.map(u => '<button class="u-row' + (u.active ? '' : ' off') + '" data-user="' + esc(u.username) + '"><span class="avatar">' + esc(initial(u.name)) + '</span><span class="r-main"><b style="display:block">' + esc(u.name) + '</b><small style="color:var(--muted)">' + esc(u.username) + (u.active ? '' : ' · ปิดใช้งาน') + '</small></span><span class="badge b-' + ({ admin: 'red', staff: 'green' })[u.role] + '">' + esc(ROLES[u.role]) + '</span></button>').join('') + '</div>' +
      '<button class="add-line" style="margin-top:12px" id="addUser">' + ICON.plus + 'เพิ่มผู้ใช้</button>';
  } else if (S.setTab === 'customers') {
    box.innerHTML = '<div class="card rise" style="margin-top:10px;overflow:hidden">' + (S.customers.length ? S.customers.map(c => '<button class="u-row' + (c.active ? '' : ' off') + '" data-cust="' + esc(c.id) + '"><span class="r-main"><b style="display:block">' + esc(c.name) + (c.branch ? ' (' + esc(c.branch) + ')' : '') + '</b><small style="color:var(--muted);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(c.address || '-') + '</small></span>' + (c.active ? '' : '<span class="badge b-gray">ปิด</span>') + '</button>').join('') : emptyHTML('ยังไม่มีลูกค้า', '')) + '</div>' +
      '<button class="add-line" style="margin-top:12px" id="addCust">' + ICON.plus + 'เพิ่มลูกค้า</button>';
  } else if (S.setTab === 'company') {
    const s = S.settings, fld = (k, l, ta) => '<div class="field' + (ta ? ' full' : '') + '"><label for="s_' + k + '">' + l + '</label>' + (ta ? '<textarea id="s_' + k + '" rows="2">' + esc(s[k]) + '</textarea>' : '<input id="s_' + k + '" value="' + esc(s[k]) + '">') + '</div>';
    box.innerHTML = '<div class="card set-card rise"><div class="f-grid">' + fld('companyName', 'ชื่อบริษัท') + fld('docTitle', 'ชื่อเอกสาร') + fld('companyAddress', 'ที่อยู่', 1) + fld('companyPhone', 'เบอร์โทร') + fld('companyTaxId', 'เลขประจำตัวผู้เสียภาษี') + '</div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-primary" id="saveCo">บันทึกหัวกระดาษ</button><button class="btn btn-ghost" id="prevCo">' + ICON.print + 'ทดลองพิมพ์</button></div></div>';
  }
}
function userDialog(u) {
  const isNew = !u; u = u || { username: '', name: '', role: 'staff', active: true };
  return dialog({ title: isNew ? 'เพิ่มผู้ใช้' : 'แก้ไขผู้ใช้', icon: ICON.key, ok: 'บันทึก',
    body: '<div class="field"><label for="u_un">ชื่อผู้ใช้ (ใช้เข้าระบบ)</label><input id="u_un" value="' + esc(u.username) + '"' + (isNew ? '' : ' disabled') + ' autocapitalize="none" placeholder="เช่น nareerat"></div>' +
      '<div class="field"><label for="u_nm">ชื่อที่แสดง (พิมพ์ในช่องเซ็น)</label><input id="u_nm" value="' + esc(u.name) + '"></div>' +
      '<div class="field"><label for="u_rl">บทบาท</label><select id="u_rl">' + Object.keys(ROLES).map(k => '<option value="' + k + '"' + (u.role === k ? ' selected' : '') + '>' + ROLES[k] + '</option>').join('') + '</select></div>' +
      '<div class="field"><label for="u_pin">' + (isNew ? 'PIN 4–6 หลัก' : 'PIN ใหม่ (เว้นว่าง = ไม่เปลี่ยน)') + '</label><input id="u_pin" inputmode="numeric" maxlength="6" autocomplete="new-password"></div>' +
      (isNew ? '' : '<label class="sw"><input type="checkbox" id="u_ac"' + (u.active ? ' checked' : '') + '> เปิดใช้งาน</label>') + '<div class="err main"></div>',
    onOk: async b => { const r = await call('saveUser', { isNew, username: $('#u_un', b).value, name: $('#u_nm', b).value.trim(), role: $('#u_rl', b).value, pin: $('#u_pin', b).value.trim(), active: isNew ? true : $('#u_ac', b).checked }); S.users = r; return true; } });
}
function custDialog(c) {
  const isNew = !c; c = c || { name: '', branch: '', address: '', active: true };
  return dialog({ title: isNew ? 'เพิ่มลูกค้า' : 'แก้ไขลูกค้า', icon: ICON.doc.replace(/72/g, '22'), ok: 'บันทึก',
    body: '<div class="field"><label for="c_nm">ชื่อลูกค้า</label><input id="c_nm" value="' + esc(c.name) + '"></div><div class="field"><label for="c_br">รหัสสาขา</label><input id="c_br" value="' + esc(c.branch) + '" placeholder="เช่น GZ"></div>' +
      '<div class="field"><label for="c_ad">ที่อยู่</label><textarea id="c_ad" rows="3">' + esc(c.address) + '</textarea></div>' + (isNew ? '' : '<label class="sw"><input type="checkbox" id="c_ac"' + (c.active ? ' checked' : '') + '> แสดงในรายการให้เลือก</label>') + '<div class="err main"></div>',
    onOk: async b => { S.customers = await call('saveCustomer', { id: c.id, name: $('#c_nm', b).value.trim(), branch: $('#c_br', b).value.trim(), address: $('#c_ad', b).value.trim(), active: isNew ? true : $('#c_ac', b).checked }); return true; } });
}
function pinDialog() {
  return dialog({ title: 'เปลี่ยน PIN', icon: ICON.key, ok: 'บันทึก',
    body: '<div class="field"><label for="p_old">PIN เดิม</label><input id="p_old" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password"></div><div class="field"><label for="p_new">PIN ใหม่ (4–6 หลัก)</label><input id="p_new" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></div><div class="field"><label for="p_new2">ยืนยัน PIN ใหม่</label><input id="p_new2" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></div><div class="err main"></div>',
    onOk: async b => { const n = $('#p_new', b).value; if (n !== $('#p_new2', b).value) throw new Error('PIN ใหม่ทั้งสองช่องไม่ตรงกัน'); await call('changePin', $('#p_old', b).value, n); toast('เปลี่ยน PIN แล้ว'); return true; } });
}

/* ======================= REFRESH ======================= */
async function refresh(silent) {
  const b = $('#refreshBtn'); b.classList.add('spin');
  try { applyData(await call('getData')); renderView(); if (S.detail) { S.detail = S.docs.find(x => x.id === S.detail.id) || null; S.detail ? renderDetail() : closeSheet('detail'); } if (!silent) toast('อัปเดตข้อมูลล่าสุดแล้ว'); }
  catch (e) { if (!e.auth && (!silent || e.net)) toast(e.message || 'โหลดข้อมูลไม่สำเร็จ', 'err', e.retry ? () => refresh() : null); }
  finally { b.classList.remove('spin'); }
}

/* ======================= EVENTS ======================= */
function bind() {
  $('#loginForm').addEventListener('submit', doLogin);
  $('#pinEye').onclick = () => { const p = $('#lp'); p.type = p.type === 'password' ? 'text' : 'password'; p.focus(); };
  document.addEventListener('click', async e => {
    const t = e.target;
    const nav = t.closest('[data-nav]'); if (nav) return setView(nav.dataset.nav);
    if (t.closest('[data-add]')) return openForm(null);
    if (t.closest('[data-logout]')) { if (await confirmBox('ออกจากระบบ?', 'ครั้งหน้าต้องใส่ชื่อผู้ใช้และ PIN ใหม่', 'ออกจากระบบ')) signOut(false); return; }
    const z = t.closest('[data-zoom]'); if (z) return lightbox(thumb(z.dataset.zoom, 1600));
    const row = t.closest('.row[data-id], .tbl tr[data-id], [data-open]'); if (row) return openDetail(row.dataset.id || row.dataset.open);
    const act = t.closest('[data-act]');
    if (act) { const d = act.dataset.id ? S.docs.find(x => x.id === act.dataset.id) : S.detail; if (act.dataset.act === 'edit' && act.dataset.id) return openForm(d); return doAction(act.dataset.act, d, act); }
    if (t.closest('[data-more]')) return showMore(S.detail);
    const cl = t.closest('[data-close]'); if (cl) { const id = cl.closest('.sheet').id.replace('Sheet', ''); return id === 'form' ? tryCloseForm() : closeSheet(id); }
    const th = t.closest('th[data-sort]'); if (th) { const k = th.dataset.sort; S.sort = { k, d: S.sort.k === k ? -S.sort.d : (k === 'customer' || k === 'no' ? 1 : -1) }; return renderList(); }
    const chip = t.closest('#chips .chip'); if (chip) { S.filter.status = chip.dataset.v; S.shown = 30; return renderList(); }
    const tab = t.closest('[data-tab]'); if (tab) { S.setTab = tab.dataset.tab; return renderSettings(); }
    if (t.closest('#chPin')) return pinDialog();
    if (t.closest('#addUser')) { if (await userDialog(null)) { toast('เพิ่มผู้ใช้แล้ว'); renderSettings(); } return; }
    const ur = t.closest('[data-user]'); if (ur) { if (await userDialog(S.users.find(u => u.username === ur.dataset.user))) { toast('บันทึกแล้ว'); renderSettings(); } return; }
    if (t.closest('#addCust')) { if (await custDialog(null)) { toast('เพิ่มลูกค้าแล้ว'); renderSettings(); } return; }
    const cr = t.closest('[data-cust]'); if (cr) { if (await custDialog(S.customers.find(c => c.id === cr.dataset.cust))) { toast('บันทึกแล้ว'); renderSettings(); } return; }
    if (t.closest('#saveCo')) {
      const b = t.closest('#saveCo'), v = {}; ['companyName', 'docTitle', 'companyAddress', 'companyPhone', 'companyTaxId'].forEach(k => v[k] = $('#s_' + k).value.trim());
      busy(b, true); try { S.settings = await call('saveSettings', v); toast('บันทึกหัวกระดาษแล้ว'); } catch (er) { toast(er.message, 'err'); } finally { busy(b, false); } return;
    }
    if (t.closest('#prevCo')) { const d = sortDocs(S.docs)[0] || { no: 'DO' + (new Date().getFullYear() + 543) + '-0000', date: todayYMD(), customer: 'ตัวอย่างลูกค้า', branch: '', address: '', note: '', status: ST.DRAFT, items: [{ code: 'MM000000', name: 'ตัวอย่างรายการ', qty: 1, unit: 'EACH', photo: '' }], qty: 1, lines: 1 }; return printDoc(d); }
  });
  $('#kpis').addEventListener('click', e => { const k = e.target.closest('.kpi'); if (k && k._go) openList(Object.assign({ q: '' }, k._go)); });
  $('#formBackdrop').onclick = () => tryCloseForm();
  $('#detailBackdrop').onclick = () => closeSheet('detail');
  $('#dlgBackdrop').onclick = () => closeDlg(null);
  $('#dlgNo').onclick = () => closeDlg(null);
  $('#dlgYes').onclick = dlgYes;
  $('#dlg').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); dlgYes(); } });
  $('#lb').onclick = () => $('#lb').classList.remove('open');
  $('#pickFile').addEventListener('change', onPicked);
  $('#formSheet').addEventListener('submit', submitForm);
  $('#saveSend').addEventListener('pointerdown', () => S.sendMode = true);
  $('#saveDraft').addEventListener('pointerdown', () => S.sendMode = false);
  $('#formSheet').addEventListener('input', onFormInput);
  $('#formSheet').addEventListener('change', e => { if (e.target.id === 'f_cust') onFormInput(e); });
  $('#formBody').addEventListener('click', onFormClick);
  $('#formBody').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); const ins = $$('#formBody input:not([type=date])'); const i = ins.indexOf(e.target); if (ins[i + 1]) ins[i + 1].focus(); } });
  $('#refreshBtn').onclick = () => refresh(false);
  $('#prevM').onclick = () => { S.month = addMonths(S.month, -1); renderDashboard(); };
  $('#nextM').onclick = () => { S.month = addMonths(S.month, 1); renderDashboard(); };
  $('#nowM').onclick = () => { S.month = todayYMD().slice(0, 7); renderDashboard(); };
  $('#q').addEventListener('input', debounce(e => { S.filter.q = e.target.value; S.shown = 30; renderList(); }, 160));
  $('#qClr').onclick = () => { S.filter.q = ''; renderList(); $('#q').focus(); };
  $('#from').onchange = e => { S.filter.from = e.target.value; S.shown = 30; renderList(); };
  $('#to').onchange = e => { S.filter.to = e.target.value; S.shown = 30; renderList(); };
  $('#clearF').onclick = () => { S.filter = { q: '', status: '', from: '', to: '' }; S.shown = 30; renderList(); };
  $('#more').onclick = () => { S.shown += 30; renderList(); };
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-open]')) return openDetail(e.target.dataset.open);
    if (e.key !== 'Escape') return;
    if ($('#lb.open')) return $('#lb').classList.remove('open');
    if (DLG) return closeDlg(null);
    if ($('#formSheet.open')) return tryCloseForm();
    if ($('#detailSheet.open')) return closeSheet('detail');
  });
  WIDE.addEventListener ? WIDE.addEventListener('change', () => S.view === 'list' && renderList()) : WIDE.addListener(() => S.view === 'list' && renderList());
  document.addEventListener('visibilitychange', () => { if (!document.hidden && S.me && Date.now() - S.loadedAt > 3 * 60 * 1000) refresh(true); });
}

/* ======================= INIT ======================= */
bind(); bootApp();
