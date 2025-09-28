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
  const renderNode = (node, x = 400, y = 50, level = 0) => {
    if (!node) return null;

    const isHighlighted = highlightedNodes.includes(node.id);
    const isMerging = mergingNodes.includes(node.id);
    const spacing = Math.max(200 / (level + 1), 50);

    return (
      <g key={node.id}>
        <motion.circle
          cx={x}
          cy={y}
          r={25}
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
          fontSize="12"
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
            fontSize="10"
            fill="#666"
          >
            File {node.originalIndex}
          </text>
        )}
        {node.left && (
          <>
            <line
              x1={x}
              y1={y + 25}
              x2={x - spacing}
              y2={y + 80}
              stroke="#666"
              strokeWidth={2}
            />
            {renderNode(node.left, x - spacing, y + 80, level + 1)}
          </>
        )}
        {node.right && (
          <>
            <line
              x1={x}
              y1={y + 25}
              x2={x + spacing}
              y2={y + 80}
              stroke="#666"
              strokeWidth={2}
            />
            {renderNode(node.right, x + spacing, y + 80, level + 1)}
          </>
        )}
      </g>
    );
  };

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Merge Tree Visualization</h2>
      <div className="overflow-x-auto">
        <svg width="800" height="400" className="border rounded min-w-full">
          {tree && renderNode(tree)}
          {!tree && (
            <text
              x="400"
              y="200"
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
    </div>
  );
};

export default OptimalMergePatternPage;   