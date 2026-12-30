# Phrase Prism

How literal is a compound in this sentence? Compare its context to labeled examples on a zero-to-five scale.

The estimator removes the target expression, compares remaining words against labeled contexts using cosine similarity and weights example scores by similarity. It declines an estimate when no words match. The examples and ratings are illustrative, not human judgments from the competition. Official benchmarking requires training examples and conversion to the organizers’ evaluation format.

## Running locally

From this folder run `python -m http.server 8040 --bind 127.0.0.1` and visit http://127.0.0.1:8040/. Run `node --test model.test.mjs` to check the model.

## Attribution

OpenAI Codex created the concept, code, tests and copy for Ayush Ojha. The interface uses original code-drawn graphics.

[SemEval 2027 Task 5 · ComPartMent](https://sites.google.com/view/semeval-compartment)
