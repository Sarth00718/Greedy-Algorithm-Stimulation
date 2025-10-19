import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// MinHeap implementation
class MinHeap {
  constructor() {
    this.heap = [];
  }

  size() {
    return this.heap.length;
  }

  insert(value, nodeRef) {
    this.heap.push({ value, nodeRef });
    this.bubbleUp(this.heap.length - 1);
  }

  extractMin() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();
    
    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.bubbleDown(0);
    return min;
  }

  bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[parentIndex].value <= this.heap[index].value) break;
      [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
      index = parentIndex;
    }
  }

  bubbleDown(index) {
    while (true) {
      let minIndex = index;
      const leftChild = 2 * index + 1;
      const rightChild = 2 * index + 2;

      if (leftChild < this.heap.length && this.heap[leftChild].value < this.heap[minIndex].value) {
        minIndex = leftChild;
      }
      if (rightChild < this.heap.length && this.heap[rightChild].value < this.heap[minIndex].value) {
        minIndex = rightChild;
      }
      if (minIndex === index) break;
      [this.heap[index], this.heap[minIndex]] = [this.heap[minIndex], this.heap[index]];
      index = minIndex;
    }
  }

  toArray() {
    return this.heap.map(item => ({ value: item.value, id: item.nodeRef.id }));
  }
}

// TreeNode class
class TreeNode {
  constructor(value, left = null, right = null, isLeaf = true, originalIndex = null) {
    this.id = Math.random().toString(36).substr(2, 9);
    this.value = value;
    this.left = left;
    this.right = right;
    this.isLeaf = isLeaf;
    this.originalIndex = originalIndex;
  }
}

// Theory and Algorithm section
const TheorySection = () => {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Theory</h2>
      
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold mb-2">What is Optimal Merge Pattern?</h3>
          <p className="text-gray-700 mb-2">
            The Optimal Merge Pattern is a greedy algorithm used to find the minimum cost of merging files. 
            When multiple files need to be merged into a single file, different merge orders result in different total costs.
          </p>
          <p className="text-gray-700">
            The algorithm always selects the two smallest files to merge first, minimizing the overall merge cost.
            This greedy approach is optimal because smaller files contribute to more merges in the final tree structure.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Why Greedy Works</h3>
          <p className="text-gray-700">
            The greedy choice is optimal because files that are merged early contribute their size to all subsequent merges. 
            By choosing the smallest files first, we minimize the contribution of larger files to the total cost.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Applications</h3>
          <ul className="text-gray-700 list-disc list-inside space-y-1">
            <li>File system operations and data compression</li>
            <li>Database query optimization</li>
            <li>Network packet merging</li>
            <li>Huffman coding construction</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// Algorithm & Complexity section with slide content
const AlgorithmComplexitySection = ({ currentStep, totalSteps }) => {
  const pseudocode = [
    "FUNCTION OPTIMAL_MERGE(S):",
    "    H = MinHeap()",
    "    FOR each size x in S:",
    "        node = TreeNode(value=x, isLeaf=true)",
    "        H.insert(x, node)",
    "",
    "    totalCost = 0",
    "    WHILE H.size() > 1:",
    "        (v1, n1) = H.extractMin()",
    "        (v2, n2) = H.extractMin()",
    "        mergedValue = v1 + v2",
    "        totalCost += mergedValue",
    "        parent = TreeNode(value=mergedValue, left=n1, right=n2, isLeaf=false)",
    "        H.insert(mergedValue, parent)",
    "        RECORD_STEP(...)",
    "",
    "    RETURN (root = H.extractMin().nodeRef, totalCost)"
  ];

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Algorithm & Complexity</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-3">Pseudocode</h3>
          <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto font-mono">
            {pseudocode.map((line, idx) => (
              <div key={idx} className="leading-5">
                {line}
              </div>
            ))}
          </pre>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-red-600">Complexity Analysis</h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-gray-700 mb-2">
                ▶ In every iteration, two delete minimum and one insert operation is performed. Construction of heap takes O(logn) time.
              </p>
              <p className="text-gray-700 mb-4">
                ▶ The total running time of this algorithm is <span className="text-red-600 font-semibold">O(nlogn)</span>.
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded">
              <h4 className="font-semibold mb-2">Standard recurrence:</h4>
              <p className="text-red-600 font-mono text-sm mb-3">
                T(n) = O(n - 1) * max(O(findmin), O(insert))
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h5 className="font-semibold mb-2">Case 1: If list is not sorted</h5>
                  <p>O(findmin) = O(n)</p>
                  <p>O(insert) = O(1)</p>
                  <p>So, T(n) = (n - 1) * n = O(n2)</p>
                </div>

                <div>
                  <h5 className="font-semibold mb-2">Case 2: If list is sorted</h5>
                  <div className="space-y-2">
                    <div>
                      <p className="font-medium">Case 2.1: List as array</p>
                      <p>O(findmin) = O(1)</p>
                      <p>O(insert) = O(n)</p>
                      <p>So, T(n) = (n - 1) * n = O(n2)</p>
                    </div>
                    <div>
                      <p className="font-medium">Case 2.2: List as min-heap</p>
                      <p>O(findmin) = O(1)</p>
                      <p>O(insert) = O(logn)</p>
                      <p>So, T(n) = (n - 1) * logn = <span className="text-red-600 font-semibold">O(nlogn)</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold">Space Complexity</h4>
              <p className="text-gray-700">O(n) for the heap and tree nodes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Controls component
const Controls = ({ 
  input, 
  setInput, 
  onStart, 
  onStep, 
  onStepBack, 
  onPlayPause, 
  onReset,
  isPlaying,
  canStep,
  canStepBack,
  animationSpeed,
  setAnimationSpeed,
  showHeap,
  setShowHeap,
  steps,
  currentStepIndex
}) => {
  const quickExamples = [
    { label: '[30,20,10]', values: [30, 20, 10] },
    { label: '[3,5,9,11,16,18,20]', values: [3, 5, 9, 11, 16, 18, 20] }
  ];

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Simulation Controls</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3">File Sizes (comma separated)</label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="30,20,10"
            className="w-full p-4 border-2 border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
          />
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3">Quick Examples</label>
          <div className="flex gap-2 flex-wrap">
            {quickExamples.map((example, idx) => (
              <button
                key={idx}
                onClick={() => setInput(example.values.join(','))}
                className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                {example.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <button
            onClick={onReset}
            className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
          >
            Reset
          </button>
          
          <button
            onClick={onStepBack}
            disabled={!canStepBack}
            className="px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            Step Back
          </button>
          
          <button
            onClick={onPlayPause}
            disabled={!steps || steps.length === 0}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors shadow-md"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          
          <button
            onClick={onStep}
            disabled={!canStep}
            className="px-4 py-2 bg-purple-500 hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
          >
            Step Forward
          </button>
          
          <div className="flex items-center gap-3 ml-6 p-3 bg-gray-100 rounded-lg">
            <label className="font-medium text-gray-700">Animation Speed:</label>
            <input
              type="range"
              min="100"
              max="2000"
              step="200"
              value={animationSpeed}
              onChange={(e) => setAnimationSpeed(parseInt(e.target.value))}
              className="w-32"
            />
            <span className="font-bold text-blue-600 min-w-[30px]">{Math.round((2100 - animationSpeed) / 200)}x</span>
          </div>
        </div>
        
        <div className="flex gap-3 mb-6">
          <button
            onClick={onStart}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors shadow-md"
          >
            Start Simulation
          </button>
        </div>
        
        <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
          <strong>Step {currentStepIndex + 1} of {steps ? steps.length : 0}</strong> | 
          Keyboard shortcuts: <kbd className="px-2 py-1 bg-gray-200 rounded">Space</kbd> (play/pause), 
          <kbd className="px-2 py-1 bg-gray-200 rounded">←</kbd> <kbd className="px-2 py-1 bg-gray-200 rounded">→</kbd> (step navigation)
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={showHeap}
              onChange={(e) => setShowHeap(e.target.checked)}
              className="mr-2"
            />
            Show Min-Heap Array
          </label>
        </div>
      </div>
    </div>
  );
};

// Tree visualization component
const TreeView = ({ tree, highlightedNodes = [], mergingNodes = [], animationSpeed = 1000 }) => {
  const nodeRadius = 25;
  const verticalSpacing = 100;
  const horizontalSpacing = 80;

  // Calculate positions using post-order traversal for proper spacing
  const calculatePositions = (node, depth = 0) => {
    if (!node) return { positions: new Map(), minX: 0, maxX: 0, maxDepth: 0 };

    const positions = new Map();
    
    if (!node.left && !node.right) {
      // Leaf node
      positions.set(node.id, { x: 0, y: depth * verticalSpacing + 60, depth });
      return { positions, minX: 0, maxX: 0, maxDepth: depth };
    }

    // Process children
    const leftResult = node.left ? calculatePositions(node.left, depth + 1) : { positions: new Map(), minX: 0, maxX: 0, maxDepth: depth };
    const rightResult = node.right ? calculatePositions(node.right, depth + 1) : { positions: new Map(), minX: 0, maxX: 0, maxDepth: depth };

    // Merge positions from children
    leftResult.positions.forEach((pos, id) => positions.set(id, pos));
    rightResult.positions.forEach((pos, id) => positions.set(id, pos));

    // Calculate this node's position
    let nodeX = 0;
    if (node.left && node.right) {
      const leftPos = positions.get(node.left.id);
      const rightPos = positions.get(node.right.id);
      nodeX = (leftPos.x + rightPos.x) / 2;
    } else if (node.left) {
      const leftPos = positions.get(node.left.id);
      nodeX = leftPos.x + horizontalSpacing;
    } else if (node.right) {
      const rightPos = positions.get(node.right.id);
      nodeX = rightPos.x - horizontalSpacing;
    }

    positions.set(node.id, { x: nodeX, y: depth * verticalSpacing + 60, depth });

    const minX = Math.min(
      nodeX,
      leftResult.minX + (node.left ? positions.get(node.left.id).x : 0),
      rightResult.minX + (node.right ? positions.get(node.right.id).x : 0)
    );
    const maxX = Math.max(
      nodeX,
      leftResult.maxX + (node.left ? positions.get(node.left.id).x : 0),
      rightResult.maxX + (node.right ? positions.get(node.right.id).x : 0)
    );

    return { 
      positions, 
      minX, 
      maxX, 
      maxDepth: Math.max(depth, leftResult.maxDepth, rightResult.maxDepth) 
    };
  };

  // Assign x-coordinates to leaves first, then work up
  const assignLeafPositions = (node, leafIndex = { current: 0 }) => {
    if (!node) return new Map();

    const positions = new Map();

    if (node.left) {
      const leftPositions = assignLeafPositions(node.left, leafIndex);
      leftPositions.forEach((pos, id) => positions.set(id, pos));
    }

    if (!node.left && !node.right) {
      // Leaf node - assign sequential position
      positions.set(node.id, { leafIndex: leafIndex.current, isLeaf: true });
      leafIndex.current++;
    }

    if (node.right) {
      const rightPositions = assignLeafPositions(node.right, leafIndex);
      rightPositions.forEach((pos, id) => positions.set(id, pos));
    }

    return positions;
  };

  // Calculate final positions
  const getFinalPositions = (node, depth = 0, leafPositions) => {
    if (!node) return new Map();

    const positions = new Map();

    if (!node.left && !node.right) {
      // Leaf node
      const leafInfo = leafPositions.get(node.id);
      const x = leafInfo.leafIndex * horizontalSpacing;
      positions.set(node.id, { x, y: depth * verticalSpacing + 60 });
      return positions;
    }

    // Process children first
    const leftPositions = node.left ? getFinalPositions(node.left, depth + 1, leafPositions) : new Map();
    const rightPositions = node.right ? getFinalPositions(node.right, depth + 1, leafPositions) : new Map();

    leftPositions.forEach((pos, id) => positions.set(id, pos));
    rightPositions.forEach((pos, id) => positions.set(id, pos));

    // Position parent at midpoint of children
    let x = 0;
    if (node.left && node.right) {
      const leftX = positions.get(node.left.id).x;
      const rightX = positions.get(node.right.id).x;
      x = (leftX + rightX) / 2;
    } else if (node.left) {
      x = positions.get(node.left.id).x;
    } else if (node.right) {
      x = positions.get(node.right.id).x;
    }

    positions.set(node.id, { x, y: depth * verticalSpacing + 60 });
    return positions;
  };

  const leafPositions = tree ? assignLeafPositions(tree) : new Map();
  const positions = tree ? getFinalPositions(tree, 0, leafPositions) : new Map();

  // Calculate SVG dimensions
  let minX = Infinity, maxX = -Infinity, maxY = 0;
  positions.forEach(pos => {
    minX = Math.min(minX, pos.x);
    maxX = Math.max(maxX, pos.x);
    maxY = Math.max(maxY, pos.y);
  });

  const padding = 100;
  const svgWidth = positions.size > 0 ? maxX - minX + padding * 2 : 800;
  const svgHeight = maxY + padding;
  const offsetX = padding - minX;

  const renderNode = (node) => {
    if (!node) return null;

    const pos = positions.get(node.id);
    if (!pos) return null;

    const x = pos.x + offsetX;
    const y = pos.y;

    const isHighlighted = highlightedNodes.includes(node.id);
    const isMerging = mergingNodes.includes(node.id);

    return (
      <g key={node.id}>
        {node.left && (
          <line
            x1={x}
            y1={y + nodeRadius}
            x2={positions.get(node.left.id).x + offsetX}
            y2={positions.get(node.left.id).y - nodeRadius}
            stroke="#666"
            strokeWidth={2}
          />
        )}
        {node.right && (
          <line
            x1={x}
            y1={y + nodeRadius}
            x2={positions.get(node.right.id).x + offsetX}
            y2={positions.get(node.right.id).y - nodeRadius}
            stroke="#666"
            strokeWidth={2}
          />
        )}
        <motion.circle
          cx={x}
          cy={y}
          r={nodeRadius}
          fill={node.isLeaf ? '#e3f2fd' : '#f3e5f5'}
          stroke={isHighlighted ? '#ff5722' : isMerging ? '#4caf50' : '#2196f3'}
          strokeWidth={isHighlighted || isMerging ? 3 : 2}
          className="cursor-pointer"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        />
        <text
          x={x}
          y={y + 5}
          textAnchor="middle"
          fontSize="14"
          fill="#333"
          fontWeight="bold"
        >
          {node.value}
        </text>
        {node.isLeaf && node.originalIndex !== null && (
          <text
            x={x}
            y={y - 35}
            textAnchor="middle"
            fontSize="11"
            fill="#666"
          >
            File {node.originalIndex}
          </text>
        )}
        {node.left && renderNode(node.left)}
        {node.right && renderNode(node.right)}
      </g>
    );
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Merge Tree Visualization</h2>
      <div className="overflow-x-auto">
        <svg 
          width="100%" 
          height={svgHeight} 
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="border rounded"
          preserveAspectRatio="xMidYMid meet"
        >
          {tree && renderNode(tree)}
          {!tree && (
            <text
              x={svgWidth / 2}
              y={svgHeight / 2}
              textAnchor="middle"
              fontSize="16"
              fill="#666"
            >
              Click "Start Simulation" to begin
            </text>
          )}
        </svg>
      </div>
    </div>
  );
};

// Legend component
const Legend = () => {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Legend</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-blue-100 border-2 border-blue-500"></div>
          <span className="text-sm font-medium">Leaf Node (Original File)</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-purple-100 border-2 border-purple-500"></div>
          <span className="text-sm font-medium">Internal Node (Merged)</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-blue-100 border-4 border-orange-500"></div>
          <span className="text-sm font-medium">Currently Highlighted</span>
        </div>
      </div>
      <div className="mt-6 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
        <strong>Keyboard shortcuts:</strong> <kbd className="px-2 py-1 bg-gray-200 rounded">Space</kbd> (play/pause), 
        <kbd className="px-2 py-1 bg-gray-200 rounded">←</kbd> <kbd className="px-2 py-1 bg-gray-200 rounded">→</kbd> (step navigation)
      </div>
    </div>
  );
};

// Step log component
const StepLog = ({ steps, currentStepIndex, onJumpToStep, totalCost }) => {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Step Log - Total Cost: <span className="text-green-600">{totalCost}</span>
      </h2>
      
      <div className="max-h-60 overflow-y-auto border rounded p-4">
        {steps.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No steps recorded yet. Start simulation to see step log.</p>
        ) : (
          steps.map((step, idx) => (
            <div
              key={idx}
              className={`p-3 mb-2 rounded cursor-pointer border transition-colors ${
                idx === currentStepIndex 
                  ? 'bg-blue-100 border-blue-300' 
                  : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
              }`}
              onClick={() => onJumpToStep(idx)}
            >
              <div className="text-sm font-medium">
                <strong>Step {idx + 1}:</strong> Merge {step.nodeA.value} + {step.nodeB.value} = {step.mergeCost}
              </div>
              <div className="text-xs text-gray-600 mt-1">
                Cumulative cost: {step.totalCostAfterMerge}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Min-Heap Process Visualization (after tree)
const HeapProcessView = ({ steps, currentStepIndex }) => {
  const getCurrentHeapState = () => {
    if (currentStepIndex < 0) return [];
    return steps[currentStepIndex]?.heapSnapshot || [];
  };

  const getStepDescription = () => {
    if (currentStepIndex < 0 || steps.length === 0) {
      return "Start simulation to see heap operations";
    }
    
    const step = steps[currentStepIndex];
    return `Step ${currentStepIndex + 1}: Extracted ${step.nodeA.value} and ${step.nodeB.value}, inserted ${step.mergeCost}`;
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Min-Heap Array Process</h2>
      
      <div className="mb-4 p-3 bg-blue-50 rounded">
        <p className="text-sm font-medium text-blue-800">{getStepDescription()}</p>
      </div>

      {getCurrentHeapState().length === 0 ? (
        <p className="text-gray-500 text-center py-8">No heap data available. Start simulation to see heap operations.</p>
      ) : (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <h3 className="text-lg font-semibold mb-2">Current Heap State:</h3>
            <div className="flex gap-2 min-w-max">
              {getCurrentHeapState().map((item, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 bg-green-100 border border-green-300 rounded text-center min-w-16"
                >
                  <div className="text-sm font-bold">{item.value}</div>
                  <div className="text-xs text-gray-600">idx: {idx}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Show heap operations history */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Heap Operations History:</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {steps.slice(0, currentStepIndex + 1).map((step, idx) => (
                <div key={idx} className="p-2 bg-gray-50 rounded text-sm border-l-4 border-blue-400">
                  <div className="font-medium">Operation {idx + 1}:</div>
                  <div className="text-gray-600">
                    • Extract min: {step.nodeA.value} (removed from heap)
                  </div>
                  <div className="text-gray-600">
                    • Extract min: {step.nodeB.value} (removed from heap)  
                  </div>
                  <div className="text-gray-600">
                    • Insert: {step.mergeCost} (added to heap)
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Heap size after operation: {step.heapSnapshot.length}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Heap visualization component (for optional toggle)
const HeapView = ({ heapArray, showHeap }) => {
  if (!showHeap) return null;

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Min-Heap Array (Optional View)</h2>
      {!heapArray || heapArray.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No heap data available. Start simulation to see heap state.</p>
      ) : (
        <div className="overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {heapArray.map((item, idx) => (
              <div
                key={idx}
                className="px-4 py-3 bg-blue-100 border border-blue-300 rounded text-center min-w-16"
              >
                <div className="text-sm font-bold">{item.value}</div>
                <div className="text-xs text-gray-600">idx: {idx}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Main App component
const OptimalMergePatternPage = () => {
  const [input, setInput] = useState('30,20,10');
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [tree, setTree] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1000);
  const [showHeap, setShowHeap] = useState(false);
  const [highlightedNodes, setHighlightedNodes] = useState([]);
  const [totalCost, setTotalCost] = useState(0);
  const [heapArray, setHeapArray] = useState([]);

  const parseInput = (inputString) => {
    return inputString
      .split(',')
      .map(s => parseInt(s.trim()))
      .filter(n => !isNaN(n) && n > 0);
  };

  const runOptimalMerge = useCallback((sizes) => {
    const heap = new MinHeap();
    const newSteps = [];
    let stepTotalCost = 0;

    // Initialize heap with leaf nodes
    sizes.forEach((size, idx) => {
      const node = new TreeNode(size, null, null, true, idx);
      heap.insert(size, node);
    });

    // Perform merges
    while (heap.size() > 1) {
      const { value: v1, nodeRef: n1 } = heap.extractMin();
      const { value: v2, nodeRef: n2 } = heap.extractMin();
      const mergeCost = v1 + v2;
      stepTotalCost += mergeCost;

      const parent = new TreeNode(mergeCost, n1, n2, false);
      heap.insert(mergeCost, parent);

      newSteps.push({
        nodeA: { id: n1.id, value: v1 },
        nodeB: { id: n2.id, value: v2 },
        parent,
        mergeCost,
        totalCostAfterMerge: stepTotalCost,
        heapSnapshot: heap.toArray(),
        tree: parent
      });
    }

    const finalRoot = heap.size() > 0 ? heap.extractMin().nodeRef : null;
    return { steps: newSteps, finalRoot, totalCost: stepTotalCost };
  }, []);

  const startSimulation = useCallback(() => {
    const sizes = parseInput(input);
    if (sizes.length < 2) {
      alert('Please enter at least 2 file sizes');
      return;
    }

    const result = runOptimalMerge(sizes);
    setSteps(result.steps);
    setCurrentStepIndex(-1);
    setTree(null);
    setTotalCost(0);
    setHighlightedNodes([]);
    setHeapArray([]);
  }, [input, runOptimalMerge]);

  const stepForward = useCallback(() => {
    if (currentStepIndex < steps.length - 1) {
      const nextIndex = currentStepIndex + 1;
      const step = steps[nextIndex];
      
      setCurrentStepIndex(nextIndex);
      setHighlightedNodes([step.nodeA.id, step.nodeB.id]);
      setTotalCost(step.totalCostAfterMerge);
      setHeapArray(step.heapSnapshot);
      
      setTimeout(() => {
        setTree(step.tree);
        setHighlightedNodes([]);
      }, animationSpeed / 2);
    }
  }, [currentStepIndex, steps, animationSpeed]);

  const stepBack = useCallback(() => {
    if (currentStepIndex >= 0) {
      const prevIndex = currentStepIndex - 1;
      setCurrentStepIndex(prevIndex);
      
      if (prevIndex >= 0) {
        const step = steps[prevIndex];
        setTree(step.tree);
        setTotalCost(step.totalCostAfterMerge);
        setHeapArray(step.heapSnapshot);
      } else {
        setTree(null);
        setTotalCost(0);
        setHeapArray([]);
      }
      setHighlightedNodes([]);
    }
  }, [currentStepIndex, steps]);

  const jumpToStep = useCallback((stepIndex) => {
    if (stepIndex >= 0 && stepIndex < steps.length) {
      const step = steps[stepIndex];
      setCurrentStepIndex(stepIndex);
      setTree(step.tree);
      setTotalCost(step.totalCostAfterMerge);
      setHeapArray(step.heapSnapshot);
      setHighlightedNodes([]);
    }
  }, [steps]);

  const playPause = useCallback(() => {
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const reset = useCallback(() => {
    setSteps([]);
    setCurrentStepIndex(-1);
    setTree(null);
    setTotalCost(0);
    setHighlightedNodes([]);
    setHeapArray([]);
    setIsPlaying(false);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    let interval;
    if (isPlaying && currentStepIndex < steps.length - 1) {
      interval = setInterval(() => {
        stepForward();
      }, animationSpeed);
    } else if (currentStepIndex >= steps.length - 1) {
      setIsPlaying(false);
    }
    
    return () => clearInterval(interval);
  }, [isPlaying, currentStepIndex, steps.length, animationSpeed, stepForward]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        playPause();
      } else if (e.key === 'ArrowRight') {
        stepForward();
      } else if (e.key === 'ArrowLeft') {
        stepBack();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [playPause, stepForward, stepBack]);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 bg-gray-50">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Optimal Merge Pattern Simulator
        </h1>
        <p className="text-xl text-gray-600">
          Visualize the greedy algorithm for optimal file merging with step-by-step animation and complexity analysis
        </p>
      </div>

      {/* Theory Section */}
      <TheorySection />

      {/* Algorithm & Complexity Section */}
      <AlgorithmComplexitySection 
        currentStep={currentStepIndex + 1} 
        totalSteps={steps.length} 
      />

      {/* Controls Section */}
      <Controls
        input={input}
        setInput={setInput}
        onStart={startSimulation}
        onStep={stepForward}
        onStepBack={stepBack}
        onPlayPause={playPause}
        onReset={reset}
        isPlaying={isPlaying}
        canStep={currentStepIndex < steps.length - 1}
        canStepBack={currentStepIndex >= 0}
        animationSpeed={animationSpeed}
        setAnimationSpeed={setAnimationSpeed}
        showHeap={showHeap}
        setShowHeap={setShowHeap}
        steps={steps}
        currentStepIndex={currentStepIndex}
      />

      {/* Tree Visualization Section */}
      <TreeView
        tree={tree}
        highlightedNodes={highlightedNodes}
        animationSpeed={animationSpeed}
      />

      {/* Min-Heap Process Section (after tree visualization) */}
      <HeapProcessView 
        steps={steps}
        currentStepIndex={currentStepIndex}
      />

      {/* Legend Section */}
      <Legend />

      {/* Step Log Section */}
      <StepLog
        steps={steps}
        currentStepIndex={currentStepIndex}
        onJumpToStep={jumpToStep}
        totalCost={totalCost}
      />

      {/* Min-Heap Array Section */}
      <HeapView 
        heapArray={heapArray} 
        showHeap={showHeap}
      />

      {/* Real-Life Application Section */}
      <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Real-Life Application</h2>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The Optimal Merge Pattern algorithm is widely used in data processing and file management systems. 
              This greedy approach ensures efficient resource utilization by minimizing the total computational cost 
              when combining multiple data sources.
            </p>
            
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Real-World Example</h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>Search Engines & Databases:</strong> When search engines or databases merge multiple sorted 
                data files or logs, the Optimal Merge Pattern minimizes total time by merging smaller files first. 
                This approach is also used in file compression tools and external sorting algorithms where large 
                datasets that don't fit in memory need to be sorted by merging smaller sorted chunks.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Visual Example: Merging Files Efficiently</h3>
            
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-lg border-2 border-purple-200">
              <p className="text-sm text-gray-600 mb-4 font-medium">
                Example: Merging three files of sizes 10 MB, 20 MB, and 30 MB
              </p>
              
              {/* Initial State */}
              <div className="mb-6">
                <div className="text-sm font-bold text-gray-700 mb-3">Initial Files:</div>
                <div className="flex gap-4 justify-center items-end">
                  <div className="text-center">
                    <div className="w-20 h-16 bg-blue-400 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                      10 MB
                    </div>
                    <div className="text-xs text-gray-600 mt-2">File A</div>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-24 bg-blue-400 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                      20 MB
                    </div>
                    <div className="text-xs text-gray-600 mt-2">File B</div>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-32 bg-blue-400 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                      30 MB
                    </div>
                    <div className="text-xs text-gray-600 mt-2">File C</div>
                  </div>
                </div>
              </div>

              {/* Step 1 */}
              <div className="mb-6 bg-white p-4 rounded-lg border-2 border-green-300">
                <div className="text-sm font-bold text-green-700 mb-3">Step 1: Merge smallest files (10 MB + 20 MB)</div>
                <div className="flex gap-4 justify-center items-center">
                  <div className="flex gap-2 items-end">
                    <div className="w-16 h-12 bg-blue-300 rounded flex items-center justify-center text-white text-xs font-bold opacity-50">10</div>
                    <span className="text-2xl text-green-600 font-bold">+</span>
                    <div className="w-16 h-20 bg-blue-300 rounded flex items-center justify-center text-white text-xs font-bold opacity-50">20</div>
                  </div>
                  <span className="text-2xl text-gray-600 font-bold">→</span>
                  <div className="w-20 h-28 bg-green-400 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                    30 MB
                  </div>
                  <span className="text-lg text-gray-600 ml-4">Cost: 30 MB</span>
                </div>
              </div>

              {/* Step 2 */}
              <div className="mb-4 bg-white p-4 rounded-lg border-2 border-green-300">
                <div className="text-sm font-bold text-green-700 mb-3">Step 2: Merge result with remaining file (30 MB + 30 MB)</div>
                <div className="flex gap-4 justify-center items-center">
                  <div className="flex gap-2 items-end">
                    <div className="w-20 h-28 bg-green-300 rounded flex items-center justify-center text-white text-sm font-bold opacity-50">30</div>
                    <span className="text-2xl text-green-600 font-bold">+</span>
                    <div className="w-20 h-28 bg-blue-300 rounded flex items-center justify-center text-white text-sm font-bold opacity-50">30</div>
                  </div>
                  <span className="text-2xl text-gray-600 font-bold">→</span>
                  <div className="w-24 h-36 bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                    60 MB
                  </div>
                  <span className="text-lg text-gray-600 ml-4">Cost: 60 MB</span>
                </div>
              </div>

              {/* Total Cost */}
              <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg border-2 border-green-400">
                <div className="text-center">
                  <div className="text-sm font-bold text-gray-700 mb-2">Total Merge Cost (Optimal)</div>
                  <div className="text-3xl font-bold text-green-600">30 + 60 = 90 MB</div>
                  <div className="text-xs text-gray-600 mt-2">
                    (Compare to non-optimal: merging 20+30 first, then +10 = 50 + 60 = 110 MB)
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
              <strong>Key Insight:</strong> By always merging the smallest files first, we minimize the total 
              processing cost. Larger files are involved in fewer merge operations, reducing overall computational overhead.
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Other Applications</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span><strong>External Sorting:</strong> Sorting massive datasets that don't fit in memory by merging sorted runs</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span><strong>Huffman Coding:</strong> Building optimal prefix codes for data compression</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span><strong>Network Packet Merging:</strong> Efficiently combining data packets in network protocols</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span><strong>Database Query Optimization:</strong> Merging sorted result sets from multiple indexes</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OptimalMergePatternPage;   