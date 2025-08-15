# Texture Transition Demo

CodropsのModel Texture Transition and Procedural Radial Noise デモのReact + TypeScript実装。

Original by Mohammed Amine Bourouis for Codrops
https://tympanus.net/codrops/2024/05/02/model-texture-transition-and-procedural-radial-noise-using-webgl/

## デモ

エネルギードリンク缶の3Dモデルに対して、ノイズベースのカラートランジション効果を実装。背景には放射状のプロシージャルノイズパターンが動的に生成されます。

## 特徴

- 🎨 **ノイズベースのカラートランジション** - Perlinノイズを使用した有機的な色遷移
- 🌀 **プロシージャル放射状ノイズ** - リアルタイムで生成される背景パターン
- 🎮 **インタラクティブ** - クリックでトランジションをトリガー、ドラッグで3Dモデルを回転
- ⚡ **カスタムシェーダー** - GLSLを使用した高性能レンダリング
- 🎯 **PresentationControls** - スムーズな3Dインタラクション

## 技術スタック

- React 18
- TypeScript
- Vite
- Three.js / React Three Fiber
- React Three Drei
- Zustand (状態管理)
- Framer Motion (アニメーション)
- d3-ease (イージング関数)

## インストール

```bash
# リポジトリのクローン
git clone https://github.com/sizukutamago/texture-transition-demo.git
cd texture-transition-demo

# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

## 使用方法

1. 開発サーバーを起動すると、ブラウザが自動的に開きます（http://localhost:3000）
2. 缶モデルまたは背景をクリックしてカラートランジションを開始
3. マウスドラッグで缶モデルを回転

## 実装詳細

### シェーダー

- **Perlin 4Dノイズ**: Stefan Gustavsonによる古典的なPerlinノイズ実装
- **パラボラ関数**: スムーズなトランジション効果のためのイージング
- **onBeforeCompile**: Three.jsの標準マテリアルを動的に修正

### 3Dモデル

- エネルギードリンク缶のGLBモデル（CC-BY-4.0ライセンス）
- HDR環境マップによるリアルなライティング

### カラーパレット

4つのカラーバリエーション：
- Purple (0x8c75ff)
- Cyan (0x5cffab)
- Pink (0xf74a8a)
- Blue (0x3df2f2)

## スクリプト

```bash
npm run dev        # 開発サーバーの起動
npm run build      # プロダクションビルド
npm run preview    # ビルドのプレビュー
npm run test       # テストの実行
```

## クレジット

- Original Demo: [Mohammed Amine Bourouis](https://github.com/mohAmineBrs)
- 3D Model: [dwalsh](https://sketchfab.com/dwalsh)
- Featured on: [Codrops](https://tympanus.net/codrops/)

## ライセンス

MIT