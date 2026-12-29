# Name matcher results

Run on 29 Dec 2026 with `npm run eval:names`.

## Read this before using the numbers

- The 100 pairs in `tests/data/name-pairs.csv` are **fictional and few**: 70 for tuning, 30 held out. Half are different people.
- **Claude wrote the labels, and a person has not checked them yet.** They were finished and frozen before the matcher was run on them. Claude had read the design and the plan, including the plan's example tests, but not the matcher code or `tests/match.test.ts`.
- **These numbers say nothing about real-world accuracy.** They only show how the matcher behaves on these made-up pairs.
- Two different people with exactly the same name are left out, because no name matcher can tell them apart. Zero wrong calls here does not cover that case.
- The held-out pairs are listed below, so they are no longer unseen. Do not tune the matcher on them.

## What the lines mean

- **Agreement:** the verdict equals `expected_verdict`, Claude's reading of the written design. The design gives no exact line between `unsure` and `different`, and does not list the known spelling pairs, so some of these labels are a judgement.
- **Wrong "same person" calls:** different people (`same_person=no`) who got `same` or `spelling_variant`. `tests/name-pairs.test.ts` fails if there are any.
- **Different people given `initials` or `added_word`:** counted separately and not failed by the test. The names do fit each other, so the design needs a shared number, or the family's answer, before treating them as one person.
- **Same person given `different`:** 4 of 50 (2 tuning, 2 holdout), worked out from the output below and the labels. Two are married surnames that replaced the old one (Anita Sharma and Anita Verma, Divya Kulkarni and Divya Joglekar). Their expected verdict was `different`, so they are not listed as disagreements. Two are the same name in different scripts. Under the design, such a paper is excluded if no strong link joins it, even if the family says it is the same person.

## Output

```text
== Tuning ==
Pairs: 70 (35 are different people)
  same: 7
  initials: 9
  added_word: 7
  spelling_variant: 5
  unsure: 20
  different: 22
Agreement with expected_verdict: 61 of 70
Disagreements: 9
  Nirmala Gouda | Nirmala Gowda: expected spelling_variant, got unsure, same_person=yes (transliteration)
  Jyoti Pillai | Jyothi Pillai: expected spelling_variant, got unsure, same_person=yes (transliteration)
  राजेश वर्मा | Rajesh Verma: expected unsure, got different, same_person=yes (Hindi script against English)
  Suresh Patil | Ramesh Patil: expected unsure, got different, same_person=no (near miss brothers)
  Mahesh Jadhav | Naresh Jadhav: expected unsure, got different, same_person=no (near miss)
  Dinesh Shukla | Ganesh Shukla: expected unsure, got different, same_person=no (near miss)
  राम जोशी | रमा जोशी: expected unsure, got different, same_person=no (Hindi script vowel signs differ)
  ಕಮಲ ಭಟ್ | ಕೋಮಲ ಭಟ್: expected unsure, got different, same_person=no (Kannada script vowel sign differs)
  मीना शर्मा | Rajesh Sharma: expected unsure, got different, same_person=no (Hindi script against English)
Wrong "same person" calls (different people given same or spelling_variant): 0
Different people given initials or added_word (need a shared number before they count): 5
  R. Naik | Ramya Naik: expected initials, got initials, same_person=no (initial is her brother Rohit)
  V K Menon | Vimala Kumari Menon: expected initials, got initials, same_person=no (initials are her husband Vinod Karthik)
  D. Fernandes | Daisy Fernandes: expected initials, got initials, same_person=no (initial is her brother Denis)
  Ram Chauhan | Ram Singh Chauhan: expected added_word, got added_word, same_person=no (cousins)
  Shobha Gaikwad | Shobha Devi Gaikwad: expected added_word, got added_word, same_person=no (sisters-in-law)

== Holdout ==
Pairs: 30 (15 are different people)
  same: 3
  initials: 5
  added_word: 3
  spelling_variant: 1
  unsure: 6
  different: 12
Agreement with expected_verdict: 23 of 30
Disagreements: 7
  Viswanath Bhandari | Vishwanath Bhandari: expected spelling_variant, got unsure, same_person=yes (holdout: transliteration)
  ಲಕ್ಷ್ಮಿ ಹೆಗ್ಡೆ | Lakshmi Hegde: expected unsure, got different, same_person=yes (holdout: Kannada script against English)
  Sunil Deshmukh | Anil Deshmukh: expected unsure, got different, same_person=no (holdout: near miss brothers)
  Anita Das | Sunita Das: expected unsure, got different, same_person=no (holdout: near miss sisters)
  Harish Acharya | Girish Acharya: expected unsure, got different, same_person=no (holdout: near miss brothers)
  Leela Varghese | Sheela Varghese: expected unsure, got different, same_person=no (holdout: near miss sisters)
  ರಮೇಶ ಗೌಡ | ಸುರೇಶ ಗೌಡ: expected unsure, got different, same_person=no (holdout: Kannada script near miss brothers)
Wrong "same person" calls (different people given same or spelling_variant): 0
Different people given initials or added_word (need a shared number before they count): 3
  S. Ganapathy | Suresh Ganapathy: expected initials, got initials, same_person=no (holdout: initial is his father Shankar)
  P. Lokesh | Parvati Lokesh: expected initials, got initials, same_person=no (holdout: initial is her husband Prasad)
  Kishan Meena | Kishan Lal Meena: expected added_word, got added_word, same_person=no (holdout: uncle and nephew)
```

## Versions

- Labels: `shasum -a 256 tests/data/name-pairs.csv` gives `2104048cfc56f8144a07a073d8af18fe537cc39153b45e5acfd97916c15e1f4e`
- Matcher: `cat lib/match/*.ts | shasum -a 256` gives `1f8fed07c751ec7c7f899a206b9f076e8af8c0c484ed92c5a3352d8ba9f3667e`

If the matcher changes, run the command again and replace the output.
