# Third-party notices

This independent browser port originated in TTS Service research. The JavaScript
normalization, stress port, eager network reconstruction, and build scripts are
provided under the repository's [MIT license](aurora-LICENSE.txt).

The following components retain their own MIT notices. Model conversion does not
replace their original licenses.

| Component | Copyright | License text |
| --- | --- | --- |
| Silero TTS `v5_cis_base` weights and reconstructed network behavior | 2025-present Silero Team | [Silero CIS MIT](aurora-LICENSE-silero-cis.txt) |
| Silero Stress 1.5 models, dictionaries, tokenizer, and ported behavior | 2020-present Silero Team | [Silero Stress MIT](aurora-LICENSE-silero-stress.txt) |
| ONNX Runtime Web 1.20.1 | Microsoft Corporation | [ONNX Runtime MIT](aurora-LICENSE-onnxruntime.txt) |

Upstream: [Silero Models](https://github.com/snakers4/silero-models),
[Silero Stress](https://github.com/snakers4/silero-stress), and
[ONNX Runtime](https://github.com/microsoft/onnxruntime/tree/v1.20.1).
Silero explicitly licenses the CIS **base** models under
[LICENSE_CIS](https://github.com/snakers4/silero-models/blob/master/LICENSE_CIS);
this does not imply the same license for other Silero models.

Both builders retain these notices: the web build copies `licenses/`, and the
standalone HTML embeds the license texts in HTML comments.

ЗВЕЗДА distributes a modified ONNX Runtime Web loader in
`aurora-ort-wasm-simd-threaded-limited.mjs` with a 512 MiB maximum for the
shared WebAssembly memory. The WebAssembly binary is the original build.
