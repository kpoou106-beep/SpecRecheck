# SpecRecheck RC29 · 검증 기록 · Validation · 验证记录 · Résultats

[한국어](README.md) · [English](README.en.md) · [简体中文](README.zh-CN.md) · [Français](README.fr.md)

## 2026-12-28 · RC29 · GitHub Sponsors

RC29는 제공된 기록을 대조합니다. 이 검사는 실행 기록의 진위나 AI 응답의 정확도를 보증하지 않습니다. 아래 RC12 실계정 기록과 이번 검사를 구분해 주세요.

RC29 compares supplied evidence. These checks do not authenticate logs or measure AI accuracy. Live ChatGPT and Claude results below are historical RC12 results.

本次核对的是 RC29 的记录和判定逻辑。下方的 AI 实测数据来自 RC12。  
Les contrôles de RC29 portent sur les preuves et les verdicts. Les essais en direct avec les deux IA concernent RC12.

| 검사 · Check | 결과 · Result |
| --- | --- |
| Public badge examples · 4 languages | 5/6 → 5/6 → 6/6 in each language |
| Current automated checks | 206 + 48 + 128 = 382/382 |
| Fixed release and graph checks | 100/100 |
| Synthetic cases | 12,000/12,000 |
| Evidence marked observed despite missing runs or a different input | RC12 incorrectly passed 7/7. RC29 marked all 7 unverified. Both accepted the matching control. |
| Chrome · evidence diagnostic example | v2 1/3, mismatch and missing input 10. v1 3/3, pass. |
| Sponsor ZIP downloaded from GitHub | 517,983 bytes · 34 files · byte-for-byte match |

**이전 버전 호환성** · 기존 기대값을 고정한 별도 334건 중 288건이 일치했습니다. 46건의 판정 차이 중 44건은 RC24에서도 확인됐습니다. 추가 두 건은 두 AI의 의견이 달라도 기록에 반례가 있으면 최종 불일치로 표시하는 예제입니다. 이전 프로젝트는 원본을 백업하고 사본을 열어 다시 확인하세요.

**Compatibility** · 288 of 334 archived expectations matched. Of the 46 differences, 44 were also present in RC24. The two additional differences reflect a recorded counterexample taking precedence over a reviewer disagreement in the demo. Recheck copies of earlier projects and keep original backups.

SHA-256 · `SpecRecheck-Sponsors-RC29.zip`

```text
f0ffeac562b6f9fa023182de68083b1ad9a0d6002c2f37fd8a6a76b0bdd88dff
```

---

## 2026-12-27 · RC12 · Archive · 이전 기록 · 历史记录 · Archives

| 언어 · Language · 语言 · Langue | ChatGPT | Claude | `fee` | `badge` |
| --- | --- | --- | --- | --- |
| [한국어](GUIDE.md) | 1/1 | 1/1 | 14/14 | [5/6 → 5/6 → 6/6](badge.mjs) |
| [English](GUIDE.en.md) | 1/1 | 1/1 | 14/14 | [5/6 → 5/6 → 6/6](badge.en.mjs) |
| [简体中文](GUIDE.zh-CN.md) | 1/1 | 1/1 | 14/14 | [5/6 → 5/6 → 6/6](badge.zh-CN.mjs) |
| [Français](GUIDE.fr.md) | 1/1 | 1/1 | 14/14 | [5/6 → 5/6 → 6/6](badge.fr.mjs) |
| 합계 · Total · 合计 | 4/4 | 4/4 | 56/56 | 20/24 → 20/24 → 24/24 |

### 한국어

각 서비스에서 프로젝트 지침을 저장하고 다시 열어 원문을 확인했습니다. 새 대화에 설명서 3절의 배송비 요청만 보냈습니다. 첫 답변에 함수와 예시, 유지할 동작, 개선점 또는 재검사 방법, 구현 원문이 담긴 후속 프롬프트 한 개가 모두 있어야 통과입니다. 한국어·영어·중국어 간체·프랑스어로 각 서비스에서 한 번씩, 총 8개 새 대화의 첫 답변이 이 기준을 충족했습니다.

여덟 함수에 아래 일곱 금액을 각각 넣어 56건 모두 기대값과 일치했습니다. 공개 배지 예제는 네 언어에서 모두 실패한 입력이 20쪽에서 10쪽으로 바뀌었고, 두 번째 비교식을 복구한 뒤 여섯 입력이 모두 맞았습니다. 표본이 작아 언어별 신뢰도 차이는 판단할 수 없습니다.

### English

We saved and reopened the project instructions in each service, then sent only the shipping request from section 3 in a fresh chat. A pass required the first response to include the function, examples, behavior to preserve, an improvement or retest, and one reusable follow-up with the exact implementation. All eight first replies met these criteria, one per service in each of the four languages.

We independently checked all eight functions against the seven amounts below. All 56 outputs matched. In every public badge example the failing input moved from 20 to 10, then all six matched after the second comparison was restored. These samples are too small to rank languages or services.

### 简体中文

在两个服务中分别保存项目指令，重新打开并核对原文。每次在新对话中只发送指南第 3 节的运费请求。首条回复须包含函数、用法示例、应保留的行为、改进建议或复查方法，以及一段包含完整实现原文的后续提示词。韩语、英语、简体中文和法语分别在两项服务中各测试一次。八次新对话的首条回复均符合以上要求。

用下方七个金额分别检查八个函数，56 个结果全部符合预期。四种语言的徽章示例中，出错的输入都从 20 页变成了 10 页。恢复第二个比较条件后，六个样本全部通过。样本量有限，无法据此比较各语言或服务的可靠性。

### Français

Nous avons enregistré les consignes de chaque projet, puis vérifié leur contenu à la réouverture. Dans une nouvelle conversation, nous avons envoyé uniquement la demande sur les frais de livraison de la section 3. Dès la première réponse, il fallait obtenir la fonction, des exemples, le comportement à préserver, une amélioration ou une méthode de vérification et une seule consigne de suivi reprenant le code à l’identique. Nous avons fait un essai par service en coréen, en anglais, en chinois simplifié et en français. Les huit premières réponses ont satisfait à ces critères.

Nous avons vérifié séparément les huit fonctions sur les sept montants du tableau. Les 56 résultats sont conformes. Dans les quatre exemples de badges, l’erreur est passée de 20 à 10 pages. Après rétablissement de la seconde comparaison, les six valeurs sont correctes. Cet échantillon est trop petit pour classer les langues ou les services.

### `fee(amount)` · KRW

| `amount` | 0 | 1 | 15000 | 29999 | 30000 | 30001 | 50000 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `fee(amount)` | 3000 | 3000 | 3000 | 3000 | 0 | 0 | 0 |

### 오프라인 검사 · Offline checks · 离线检查 · Tests hors ligne

| RC12 | 결과 · Result · 结果 · Résultat |
| --- | ---: |
| 선택한 자동 검사 · Selected automated checks · 本次自动检查 · Tests automatisés sélectionnés | 119/119 |
| 위 검사에 포함된 모의 저장·복원 · Simulated round trips included above · 其中的模拟保存与恢复 · Dont simulations d’enregistrement et de restauration | 64/64 |

8 JSON × 2 workbenches × 4 languages = 64.

### ZIP · SHA-256

`SpecRecheck-Sponsors-RC12.zip` · 384,388 bytes · 33 files

```text
db9e7fbac82326064b1359efe32616f0f2a733089ecda208235d32f973c4a461
```

GitHub에서 다시 내려받은 ZIP의 SHA-256과 파일 33개가 빌드 원본과 일치했습니다.  
The ZIP downloaded from GitHub matched the original checksum and all 33 files.  
从 GitHub 重新下载的压缩包与原始构建的校验值相同，33 个文件的内容逐一核对无误。  
L’archive téléchargée depuis GitHub a la même empreinte que l’original. Les 33 fichiers sont identiques.
