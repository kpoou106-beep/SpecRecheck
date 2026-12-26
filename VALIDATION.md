# SpecRecheck RC12 · 검증 기록 · Validation · 验证记录 · Résultats

[한국어](README.md) · [English](README.en.md) · [简体中文](README.zh-CN.md) · [Français](README.fr.md)

2026-12-27 · RC12 preview

| 언어 · Language · 语言 · Langue | ChatGPT | Claude | `fee` | `badge` |
| --- | --- | --- | --- | --- |
| [한국어](GUIDE.md) | 1/1 | 1/1 | 14/14 | [5/6 → 5/6 → 6/6](badge.mjs) |
| [English](GUIDE.en.md) | — | — | — | [5/6 → 5/6 → 6/6](badge.en.mjs) |
| [简体中文](GUIDE.zh-CN.md) | 1/1 | 1/1 | 14/14 | [5/6 → 5/6 → 6/6](badge.zh-CN.mjs) |
| [Français](GUIDE.fr.md) | 1/1 | 1/1 | 14/14 | [5/6 → 5/6 → 6/6](badge.fr.mjs) |

### 한국어

각 서비스에서 프로젝트 지침을 저장하고 다시 열어 원문을 확인했습니다. 새 대화에 설명서 3절의 배송비 요청만 보냈습니다. 첫 답변에 함수와 예시, 유지할 동작, 개선점 또는 재검사 방법, 구현 원문이 담긴 후속 프롬프트 한 개가 모두 있어야 통과입니다. 한국어·중국어 간체·프랑스어에서 각 서비스당 한 번씩 총 6건을 확인했습니다. **—는 RC12에서 미실행**입니다. 영어는 RC11 개정 2판에서 두 서비스 모두 통과했으며 이번 결과에 합산하지 않았습니다.

여섯 함수에 아래 일곱 금액을 각각 넣어 42건 모두 기대값과 일치했습니다. 공개 배지 예제는 네 언어에서 모두 실패한 입력이 20쪽에서 10쪽으로 바뀌었고, 두 번째 비교식을 복구한 뒤 여섯 입력이 모두 맞았습니다. 표본이 작아 언어별 신뢰도 차이는 판단할 수 없습니다.

### English

We saved and reopened the project instructions in each service, then sent only the shipping request from section 3 in a fresh chat. A pass required the first response to include the function, examples, behavior to preserve, an improvement or retest, and one reusable follow-up with the exact implementation. We ran one conversation per service in each of three languages. **A dash means the RC12 test has not run.** Both English checks passed on RC11 revision 2 and are excluded here.

We independently checked all six functions against the seven amounts below. All 42 outputs matched. In every public badge example the failing input moved from 20 to 10, then all six matched after the second comparison was restored. These samples are too small to rank languages or services.

### 简体中文

在两个服务中分别保存项目指令，重新打开并核对原文。每次在新对话中只发送指南第 3 节的运费请求。首条回复须包含函数、用法示例、应保留的行为、改进建议或复查方法，以及一段包含完整实现原文的后续提示词。韩语、简体中文和法语各在两个服务中测试一次。**横线表示 RC12 尚未实测。** 英语在 RC11 第 2 次修订版中通过了两次测试，本表未计入这两次结果。

用下方七个金额分别检查六个函数，42 个结果全部符合预期。四种语言的徽章示例中，出错的输入都从 20 页变成了 10 页。恢复第二个比较条件后，六个样本全部通过。样本量有限，无法据此比较各语言或服务的可靠性。

### Français

Nous avons enregistré les consignes de chaque projet, puis vérifié leur contenu à la réouverture. Dans une nouvelle conversation, nous avons envoyé uniquement la demande sur les frais de livraison de la section 3. Dès la première réponse, il fallait obtenir la fonction, des exemples, le comportement à préserver, une amélioration ou une méthode de vérification et une seule consigne de suivi reprenant le code à l’identique. Nous avons fait un essai par service en coréen, en chinois simplifié et en français. **Un tiret indique un essai encore à faire sous RC12.** Les deux essais en anglais réussis sous RC11, révision 2, sont exclus du bilan.

Nous avons vérifié séparément les six fonctions sur les sept montants du tableau. Les 42 résultats sont conformes. Dans les quatre exemples de badges, l’erreur est passée de 20 à 10 pages. Après rétablissement de la seconde comparaison, les six valeurs sont correctes. Cet échantillon est trop petit pour classer les langues ou les services.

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
