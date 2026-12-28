// Each pair shares a primary source and a short exercise on an existing day.
export const discoveries = [
  {
    day: 11, topic: "The Transformer", paper: "1706.03762",
    facts: [
      "The original Transformer proved itself translating sentences. One of its big tests was turning English into German.",
      "The Transformer team trained its English-to-French model in 3½ days on eight GPUs. That adds up to 28 GPU-days.",
    ],
    task: "Draw arrows from the last word in “The cat chased it” to two earlier words. Explain what the arrows can and cannot tell you.",
    check: "Attention weights describe how much each value contributes to a head’s weighted sum. The sentence alone leaves the identity of “it” unclear.",
  },
  {
    day: 31, topic: "Multimodal search with CLIP", paper: "2103.00020",
    facts: [
      "CLIP learned by matching pictures with captions. Its training collection contained 400 million image and text pairs.",
      "CLIP can use written descriptions as labels for a new image task. The original team tested transfer across more than 30 vision datasets.",
    ],
    task: "Give a café photo two possible captions. Then write a harder pair that differs by just one visual detail.",
    check: "Try “a red mug” versus “a blue mug.” Rank both against the same image using a shared image and text embedding space. Record whether the correct color wins.",
  },
  {
    day: 37, topic: "Fine-tuning with LoRA", paper: "2106.09685",
    facts: [
      "LoRA lets a model learn a new task while its original weights stay frozen. Two smaller matrices learn the update.",
      "In one GPT-3 comparison, LoRA cut the number of trainable parameters by a factor of 10,000. GPU memory fell by a much smaller factor of three.",
    ],
    task: "Compare training a full 1,000 by 1,000 matrix with training two factors of sizes 1,000 by 8 and 8 by 1,000.",
    check: "The full update has a million entries. The two factors have 16,000 together. You still need the frozen base weights to run the model.",
  },
  {
    day: 46, topic: "Speech recognition with Whisper", paper: "2212.04356",
    facts: [
      "The Whisper team used 680,000 hours of audio supervision. Listening around the clock at normal speed would take over 77 years.",
      "Whisper learned from multilingual audio paired with transcripts. Its researchers tested how well it handled other speech datasets without extra training on each one.",
    ],
    task: "A transcript changes “order fifteen” to “order fifty.” Design a check before a voice assistant calls the lookup tool.",
    check: "Read back the identifier for confirmation and test both recordings. Score exact order IDs alongside general transcript quality.",
  },
  {
    day: 101, topic: "vLLM and the KV cache", paper: "2309.06180",
    facts: [
      "The vLLM team borrowed an idea from operating systems. PagedAttention manages a model’s growing attention cache in blocks, much like virtual memory.",
      "In the original vLLM benchmarks, the system served two to four times the throughput of the compared systems at similar latency. Longer sequences showed larger gains.",
    ],
    task: "A simplified cache holds four tokens per block. How many blocks do two independent requests of five and nine tokens need?",
    check: "Two plus three makes five blocks. Fourteen of twenty slots are occupied. Compare this with reserving sixteen slots per request up front.",
  },
  {
    day: 16, topic: "Few-shot learning", paper: "2005.14165",
    facts: [
      "The GPT-3 researchers tested whether the model could unscramble words and use an invented word in a sentence.",
      "In GPT-3’s few-shot tests, examples arrived inside the prompt. The model’s 175 billion parameters stayed fixed during those tasks.",
    ],
    task: "Invent a label for refund requests. Write two demonstrations, then classify a new ticket with and without them.",
    check: "Keep the test ticket and settings fixed. Record whether the examples changed the label and how many extra input tokens they cost.",
  },
  {
    day: 50, topic: "RAG and memory", paper: "2005.11401",
    facts: [
      "The original RAG system paired a language model with a searchable index of Wikipedia passages. Part of its memory lived outside the model.",
      "The RAG researchers tested a design where different tokens in one answer could draw on different passages.",
    ],
    task: "A shop moves its pickup point. Which part of a RAG assistant would you update first?",
    check: "Replace and reindex the passage, invalidate old results and replay the location question. Verify both the new answer and its source revision.",
  },
  {
    day: 93, topic: "Human feedback and RLHF", paper: "2203.02155",
    facts: [
      "On the study’s prompts, human evaluators preferred answers from a 1.3 billion parameter InstructGPT model over those from a 175 billion parameter GPT-3 model.",
      "InstructGPT’s human trainers did two jobs. They demonstrated good responses and ranked model outputs to help train a reward model.",
    ],
    task: "Rank two support answers, one friendly but wrong and one terse but accurate. Write the rule you used.",
    check: "Grade factual support separately from tone. Ask another person to rank the pair and inspect any disagreement before using the labels.",
  },
  {
    day: 10, topic: "Vision Transformers", paper: "2010.11929",
    facts: [
      "A Vision Transformer can read a picture as a sequence of small patches. The researchers even called their paper “An Image is Worth 16x16 Words.”",
      "With 16-pixel square patches, a 224-pixel square image yields 196 patches. Doubling both sides gives 784 patches before any special tokens.",
    ],
    task: "Count the patches in a 320 by 160 image using 16 by 16 tiles. Then halve the tile width and height.",
    check: "20 times 10 gives 200. With 8-pixel tiles you get 40 times 20, or 800. Smaller tiles increase the sequence length.",
  },
  {
    day: 38, topic: "Quantized fine-tuning with QLoRA", paper: "2305.14314",
    facts: [
      "The QLoRA team fine-tuned a 65 billion parameter model on one GPU with 48 GB of memory.",
      "In QLoRA, gradients travel through a frozen four-bit model to update small trainable adapters. A layer can help compute a gradient while its own weights stay fixed.",
    ],
    task: "Estimate the raw payload of 65 billion four-bit weights. What else needs space during fine-tuning?",
    check: "The ideal payload is 32.5 decimal GB. Allow room for quantization metadata, activations, adapters, gradients and optimizer state.",
  },
  {
    day: 12, topic: "Diffusion models", paper: "2006.11239",
    facts: [
      "A landmark image generation paper drew inspiration from nonequilibrium thermodynamics, a branch of physics that studies systems undergoing change.",
      "Denoising diffusion models can start with random noise and gradually turn it into an image through repeated predictions.",
    ],
    task: "Sketch three snapshots of a noisy image becoming clearer. Compare the unit of progress with text generation.",
    check: "One denoising step can change many pixels together. A conventional autoregressive text decoder extends a sequence one token at a time.",
  },
  {
    day: 104, topic: "FlashAttention", paper: "2205.14135",
    facts: [
      "FlashAttention speeds up exact attention by moving less data between parts of GPU memory. It processes the work in tiles.",
      "The original FlashAttention paper reported a threefold training speedup on GPT-2 at a sequence length of 1,024 in its benchmark.",
    ],
    task: "An attention kernel runs twice as fast but used only 20% of your original runtime. Estimate the overall gain.",
    check: "A 100 ms run becomes 80 plus 10, or 90 ms. Profile the full request before promising a twofold speedup.",
  },
  {
    day: 8, topic: "BERT pretraining", paper: "1810.04805",
    facts: [
      "BERT can use words on both sides of a gap. In “I sat on the ___ of the river,” the ending helps identify the missing word.",
      "The original BERT paper reported new best results on eleven language tasks, including question answering and sentence inference.",
    ],
    task: "Complete “I reached the bank…” twice so that the word bank has two different meanings.",
    check: "Try “to deposit cash” and “of the river.” Explain which later words resolve the ambiguity and what a left-to-right predictor knows before seeing them.",
  },
  {
    day: 39, topic: "Speculative decoding", paper: "2211.17192",
    facts: [
      "A small model can draft several tokens for a larger one to check together. Speculative decoding can preserve the larger model’s sampling distribution.",
      "The original speculative decoding experiments sped up T5-XXL by a factor of two to three compared with the standard T5X implementation.",
    ],
    task: "A draft takes 8 ms and verification takes 32 ms. Compare accepting four tokens with accepting just one.",
    check: "Ignoring other costs, 40 ms buys four tokens at 10 ms each or one at 40 ms. Measure accepted tokens per verification alongside latency.",
  },
  {
    day: 54, topic: "Image segmentation with SAM", paper: "2304.02643",
    facts: [
      "Segment Anything’s training collection had over a billion masks on 11 million images. One picture can contain many separate outlined regions.",
      "The Segment Anything team put the model inside its own data collection process to help produce more segmentation masks.",
    ],
    task: "Two regions in the same product image support different claims. Design a citation for each.",
    check: "Store the image ID, version and region or mask ID. Check that each cited region shows the claimed detail.",
  },
  {
    day: 23, topic: "Rotary position embeddings", paper: "2104.09864",
    facts: [
      "RoPE gives token positions a geometric meaning. It rotates parts of the query and key vectors according to where each token sits.",
      "With rotary embeddings, shifting two positions together can preserve their relative angle. Attention can use that angle to represent distance.",
    ],
    task: "Imagine a single rotation of ten degrees per step. Compare positions 2 and 5 with positions 7 and 10.",
    check: "Both pairs differ by three steps, or 30 degrees in this simplified example. Real RoPE uses several rotation rates.",
  },
  {
    day: 106, topic: "Knowledge distillation", paper: "1910.01108",
    facts: [
      "DistilBERT learned from a larger teacher during pretraining. The researchers also tried their smaller model on a mobile device.",
      "The DistilBERT team reported a 40% smaller model that retained about 97% of its teacher’s language understanding performance on their evaluation.",
    ],
    task: "Pick a support queue for a smaller student model and name one error that should force escalation.",
    check: "Use a low-risk route such as FAQ classification. Check per-category errors and escalate ambiguous or consequential requests.",
  },
  {
    day: 52, topic: "Object detection with DETR", paper: "2005.12872",
    facts: [
      "DETR treats finding objects in a photo as predicting a set. The order of the objects in the answer can vary.",
      "DETR’s training matches predictions to objects one to one. This helped the researchers simplify duplicate box handling.",
    ],
    task: "Compare two outputs that contain the same three objects in reverse order. When should reversing them matter?",
    check: "Object membership can match perfectly while search ranking changes completely. Choose a set metric or a rank metric to fit the task.",
  },
  {
    day: 57, topic: "Learning from preferences", paper: "2009.01325",
    facts: [
      "A summarization model trained with human feedback on Reddit posts also produced useful news summaries without news-specific fine-tuning.",
      "In a summarization study, people preferred results optimized for a learned reward over results optimized for the text overlap metric ROUGE.",
    ],
    task: "Write a summary of “Refunds are allowed except on final sale items” that keeps most words but loses the exception.",
    check: "Deleting “except” can reverse the policy. Add a question about final sale items to catch the error.",
  },
  {
    day: 21, topic: "Worked examples in prompts", paper: "2201.11903",
    facts: [
      "In a 2022 math benchmark experiment, eight worked examples in a prompt helped a 540 billion parameter model reach a new best score on GSM8K.",
      "Researchers tested worked examples on three kinds of problems, including arithmetic, everyday reasoning and symbolic manipulation.",
    ],
    task: "Compare a prompt containing final answers with one containing short worked examples. What should your experiment control?",
    check: "Use the same test cases, model and grading rule. Compare correctness and input cost, and keep test answers out of the demonstrations.",
  },
];
