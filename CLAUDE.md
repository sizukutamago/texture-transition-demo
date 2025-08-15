# Noise Transition Demo

## プロジェクト概要
WebGLとThree.jsを使用したノイズベースのトランジションエフェクトデモ。Codorpsのノイズトランジションデモをインスピレーションに、React + TypeScriptで実装。

## 技術スタック
- **フレームワーク**: React 18 + TypeScript
- **ビルドツール**: Vite
- **3Dグラフィックス**: Three.js, React Three Fiber, React Three Drei
- **状態管理**: Zustand
- **アニメーション**: Framer Motion
- **テスト**: Vitest, Testing Library

## ディレクトリ構成
```
src/
├── components/       # Reactコンポーネント
│   ├── Scene.tsx    # メイン3Dシーンコンテナ
│   ├── NoiseBackground.tsx  # ノイズ背景エフェクト
│   ├── TransitionModel.tsx  # トランジション付き3Dモデル
│   └── Controls.tsx         # カメラコントロール
├── shaders/         # GLSLシェーダー
│   ├── noiseShader.ts       # ノイズ背景シェーダー
│   └── transitionShader.ts  # トランジションシェーダー
├── store/           # 状態管理
│   └── useStore.ts  # Zustandストア
├── App.tsx          # メインアプリケーション
└── main.tsx         # エントリーポイント
```

## 開発ルール

### 基本ルール
- コードの変更時は既存のコーディングスタイルに従う
- 新しいファイルを作成する前に既存のファイルの編集を検討する
- ドキュメントファイル（*.md）は明示的に要求された場合のみ作成する
- コミットメッセージは変更内容を明確に記述する

### コーディング規約
- TypeScriptの厳密モードを使用
- React Hooksのルールに従う
- シェーダーコードはGLSL ES 3.0の仕様に準拠
- コンポーネントは関数コンポーネントで記述
- 状態管理はZustandを使用

### パフォーマンス最適化
- React.memoやuseMemoを適切に使用してレンダリングを最適化
- Three.jsのジオメトリとマテリアルは再利用する
- シェーダーの計算は可能な限り頂点シェーダーで行う

### テスト
- `npm run test` - テストを実行
- `npm run test:ui` - Vitest UIでテストを実行
- `npm run test:coverage` - カバレッジレポートを生成

### ビルドとデプロイ
- `npm run build` - プロダクションビルドを生成
- `npm run preview` - ビルド結果をプレビュー

## よく使うコマンド
```bash
# 開発サーバーの起動
npm run dev

# TypeScriptの型チェック
npm run build

# テストの実行
npm run test

# プロダクションビルド
npm run build

# ビルドのプレビュー
npm run preview

# 依存関係のインストール
npm install
```

## 主な機能
1. **ノイズベースの背景アニメーション** - Perlinノイズを使用した動的な背景エフェクト
2. **3Dモデルのテクスチャトランジション** - ノイズディストーションを使った滑らかな色遷移
3. **インタラクティブな操作** - クリックでトランジションをトリガー、マウスドラッグで3Dモデルを回転
4. **レスポンシブデザイン** - 画面サイズに応じて自動調整

## シェーダーの仕組み
- **ノイズ生成**: Simplexノイズアルゴリズムを使用
- **トランジション**: パラボリック関数による滑らかな遷移
- **カラーパレット**: 5つのプリセットカラーパレットを循環

## 注意事項
- WebGL2対応のブラウザが必要
- GPUパフォーマンスによってフレームレートが変動する可能性がある
- モバイルデバイスでは一部のエフェクトが制限される場合がある

## トラブルシューティング
- **画面が黒い場合**: WebGLがサポートされているか確認
- **パフォーマンスが悪い場合**: Chrome DevToolsのPerformanceタブで分析
- **シェーダーエラー**: ブラウザコンソールでGLSLコンパイルエラーを確認

## 参照
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Zustand](https://github.com/pmndrs/zustand)
- 開発ルール: https://github.com/sizukutamago/claude-rule