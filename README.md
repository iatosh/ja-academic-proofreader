# ja-academic-proofreader

日本語の学術文を添削する，エージェント用のプラグイン（[Agent Plugins 1.0](https://agent-plugins.org/specification)）．

機械的に判定できる部分は textlint のプリセット [textlint-rule-preset-ja-academic-writing](https://github.com/iatosh/textlint-rule-preset-ja-academic-writing) で検出し，文脈を読まないと判定できない部分をスキルの手順で判定する．

まだ作り始めたところで，使える状態ではない．進め方は [CONTRIBUTING.md](CONTRIBUTING.md) にある．

## 入れ方

### Claude Code にプラグインとして入れる

Claude Code の中で，次を実行する．

```
/plugin install iatosh/ja-academic-proofreader
```

手元のフォルダから読み込むときは，次のように起動する．

```bash
claude --plugin-dir /path/to/ja-academic-proofreader
```

### スキルのフォルダだけを使う

`skills/ja-academic-proofreader/` は，それだけで [Agent Skills](https://agentskills.io/specification) のスキルとして動く．エージェントがスキルを探す場所に，このフォルダへのリンクを置く．Claude Code では次のとおり．

```bash
git clone https://github.com/iatosh/ja-academic-proofreader.git
ln -s "$PWD/ja-academic-proofreader/skills/ja-academic-proofreader" ~/.claude/skills/ja-academic-proofreader
```

スキルが使うファイルは，すべてこのフォルダの中に置いてある．
