// import {
//   initConnection,
//   purchaseErrorListener,
//   purchaseUpdatedListener,
//   type ProductPurchase,
//   type PurchaseError,
//   flushFailedPurchasesCachedAsPendingAndroid,
//   requestPurchase,
//   requestSubscription,
//   finishTransaction,
//   SubscriptionPurchase,
//   getProducts,
//   getSubscriptions,
//   getAvailablePurchases
// } from 'react-native-iap';
// import RazorpayCheckout from 'react-native-razorpay';
// import { notifyTransactionGoogle } from '../state_mgmt/AppCommonSlice';
// import { API_GOOGLE_SUB_SYNC, LogData, LogError } from '../app_config/AppConstants';
// import { isRejected } from '@reduxjs/toolkit';

// // https://react-native-iap.dooboolab.com/docs/api-reference/hooks/
// // https://github.com/dooboolab-community/react-native-iap/blob/main/IapExample/src/screens/ClassSetup.tsx#L141

// var purchaseUpdateSubscription = null;
// var purchaseErrorSubscription = null;
// var onGoogleBillingResult : any = null
// var googleSubDetails : any = null;


// const purchase = async (sku: string) => {
//     try {
//       await requestPurchase({
//         sku,
//         andDangerouslyFinishTransactionAutomaticallyIOS: false,
//       });
//     } catch (err) {
//     }
//   };

//   export const subscribewithsku = async (subDetails: any , resultCallback:any) => {
//     try {
      
//       onGoogleBillingResult = resultCallback;
//       googleSubDetails = subDetails;
//       const skuss =   [subDetails.sku]
//       const products = await getSubscriptions({
//         skus: skuss,
//       });
//       let offeertoken = "";
//       if(products && products[0] && products[0].subscriptionOfferDetails.length>0) {
//         offeertoken = products[0].subscriptionOfferDetails[0].offerToken
//       }

//       subscribe( subDetails.sku, offeertoken)
      

      
    
//     } catch (err) {
//     }
//   };

//  export const subscribe = async (sku: string, offerToken: string | undefined) => {
//     try {
   
//       await requestSubscription({
//         sku,
//         ...(offerToken && {subscriptionOffers: [{sku, offerToken}]}),
//       });
//     } catch (err) {
//     }
//   };

//   export function getActiveGooglePurchases(callback:any){
//     try {
//       const availpush =  getAvailablePurchases({ alsoPublishToEventListener:false,
//         automaticallyFinishRestoredTransactions:false, onlyIncludeActiveItems:true })
//         availpush.then(repp => {
//            try {

//             const respp =   notifyTransactionGoogle(API_GOOGLE_SUB_SYNC,repp )
//             respp.then(ressss=>{
//               try {
//                 callback()
//               } catch (error) {
//                 LogError("IAPHelper getActiveGooglePurchases notifyTransactionGoogle inside catch error",error)
//               }
//             },isRejected=>{
//               callback()
//             }).catch(error=>{
//               callback()
//             })
             
//            } catch (error) {
//              callback()
//              LogError("IAPHelper getActiveGooglePurchases getAvailablePurchases inside catch error",error)
//            }
//         },isRejected=>{
//           callback()
//         }).catch(error=>{
//           callback()
//         })
        
//     } catch (error) {
//       LogError("IAPHelper getActiveGooglePurchases getAvailablePurchases outside catch error",error)
//       callback()
//     } 
//   }

//   export function initIap() {
//     try {
//       initConnection().then(() => {

// try {
//   const availpush =  getAvailablePurchases({ alsoPublishToEventListener:false,
//     automaticallyFinishRestoredTransactions:false, onlyIncludeActiveItems:true })
//     availpush.then(repp => {
//        try {
         

//          notifyTransactionGoogle(API_GOOGLE_SUB_SYNC,repp )
         
//        } catch (error) {
//          LogError("IAPHelper initIap getAvailablePurchases availpush inside catch error",error)
//        }
//     })


//  flushFailedPurchasesCachedAsPendingAndroid()
//    .catch((reason) => {
//    })
//    .then((onstatus) => {
//     try {
     
//      purchaseUpdateSubscription = purchaseUpdatedListener(
//        (purchase: SubscriptionPurchase | ProductPurchase) => {
//          const receipt = purchase.transactionReceipt;
//          if (receipt) {

//            if (onGoogleBillingResult) {

//              const receiptDownloadcalback =async (status:number, isConsumable :boolean  ) => {

//                try {
//                    if (status == 1) {
//                      const result =   await finishTransaction({purchase : purchase, isConsumable: isConsumable});
                     
//                    } else if (status == 0) {
                     
//                    }
//                } catch (error) {
//                }                   

//              }

//              onGoogleBillingResult(googleSubDetails,receipt,receiptDownloadcalback)

//            }

//          }
//        },
//      );

//      purchaseErrorSubscription = purchaseErrorListener(
//        (error: PurchaseError) => {
//          try {
//            if (onGoogleBillingResult) {
         
//              if(error){

//                onGoogleBillingResult(googleSubDetails,JSON.stringify(error),null)
//              }
//              else{
//              const failed={"error":"Something Went Wrong!"};
//                onGoogleBillingResult(googleSubDetails,JSON.stringify(failed),null)
//              }
//            }
//          } catch (error) {
//            LogError('IAPHelper', error)
//          }

         
//          // {"code": "E_ALREADY_OWNED", "debugMessage": "", "message": "You already own this item.", "responseCode": 7}
//        },
//      );
//     } catch (error) {
//       LogError("IAPHelper initIap flushFailedPurchasesCachedAsPendingAndroid catch error",error)

//     }
     
//    });
// } catch (error) {
//   LogError("IAPHelper initIap initConnection inside catch error",error)
// }
       

//       });


//     } catch (error) {
//     }
    
//   }


//   export function invokeRazorpay(paymentConfig:any,resultCalback:any) {

//     try {
//       RazorpayCheckout.open(paymentConfig).then((data) => {
//         try {
//           resultCalback(data)
//         } catch (error) {
//           LogError("IAPHelper invokeRazorpay RazorpayCheckout inside catch error",error)
//         }

//         // handle success
//         //alert(`Success: ${data.razorpay_payment_id}`);
//       }).catch((error) => {
//         resultCalback( error.error)
//         // handle failure
//         // alert(`Error: ${error.code} | ${error.description}`);
//       });
//     } catch (error) {
//     }

//   }




import {
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
  type ProductPurchase,
  type PurchaseError,
  flushFailedPurchasesCachedAsPendingAndroid,
  requestPurchase,
  requestSubscription,
  finishTransaction,
  SubscriptionPurchase,
  getProducts,
  getSubscriptions,
  getAvailablePurchases,
  setup,
} from '@iaptic/react-native-iap';
import RazorpayCheckout from "react-native-razorpay";
import { notifyTransactionGoogle, notifyTransactionIOS } from "../state_mgmt/AppCommonSlice";
import {
  API_GOOGLE_SUB_SYNC,
  API_IOS_SUB_SYNC,
  LogData,
  LogError,
} from "../app_config/AppConstants";
import { isRejected } from "@reduxjs/toolkit";

// https://react-native-iap.dooboolab.com/docs/api-reference/hooks/
// https://github.com/dooboolab-community/react-native-iap/blob/main/IapExample/src/screens/ClassSetup.tsx#L141

import { Platform } from 'react-native';

var purchaseUpdateSubscription = null;
var purchaseErrorSubscription = null;
var onGoogleBillingResult: any = null;
var googleSubDetails: any = null;
var onIOSBillingResult: any = null;
var IOSSubDetails: any = null;

const purchase = async (sku: string) => {
  try {
    await requestPurchase({
      sku,
      andDangerouslyFinishTransactionAutomaticallyIOS: false,
    });
  } catch (err) {}
};

// export const subscribewithsku = async (subDetails: any , resultCallback:any) => {
//   try {

//     onGoogleBillingResult = resultCallback;
//     googleSubDetails = subDetails;
//     const skuss =   [subDetails.sku]
//     const products = await getSubscriptions({
//       skus: skuss,
//     });
//     let offeertoken = "";
//     if(products && products[0] && products[0].subscriptionOfferDetails.length>0) {
//       offeertoken = products[0].subscriptionOfferDetails[0].offerToken
//     }

//     subscribe( subDetails.sku, offeertoken)

//   } catch (err) {
//   }
// };

/**
 * Query Play Billing product details for a list of subscription SKUs.
 * Wraps getSubscriptions (BillingClient.queryProductDetailsAsync).
 * Returns the raw products array, or [] on failure / empty input.
 */
export const queryGoogleProductDetails = async (skus: string[]) => {
  const list = Array.isArray(skus)
    ? skus.filter((s) => typeof s === 'string' && s.trim().length > 0)
    : [];
  if (list.length === 0) {
    return [];
  }
  try {
    LogData('GP_QUERY_PRODUCT_DETAILS_START', { skus: list, count: list.length });
    const products = await getSubscriptions({ skus: list });
    LogData('GP_QUERY_PRODUCT_DETAILS_RESULT', {
      skus: list,
      count: Array.isArray(products) ? products.length : -1,
      products,
    });

    // // TEMP DEBUG: query each SKU alone to see which Play accepts (revert after debug)
    // for (const sku of list) {
    //   try {
    //     const one = await getSubscriptions({ skus: [sku] });
    //     LogData('GP_QUERY_PRODUCT_DETAILS_ONE', {
    //       sku,
    //       count: Array.isArray(one) ? one.length : -1,
    //       productId: one?.[0]?.productId,
    //       products: one,
    //     });
    //   } catch (oneErr) {
    //     LogError('GP_QUERY_PRODUCT_DETAILS_ONE_FAIL', { sku, error: oneErr });
    //   }
    // }

    return Array.isArray(products) ? products : [];
  } catch (err) {
    LogError('GP_QUERY_PRODUCT_DETAILS_FAIL', { skus: list, error: err });
    return [];
  }
};

export const subscribewithsku = async (subDetails, resultCallback) => {
  try {
    onGoogleBillingResult = resultCallback;
    googleSubDetails = subDetails;

    LogData('GP_GET_SUBS_START', { sku: subDetails?.sku });
    const products = await getSubscriptions({
      skus: [subDetails.sku],
    });

    // Play has no product for this SKU (not sold in this country / not active):
    // report it now instead of calling requestSubscription, which would fail with a vague error.
    if (!products || products.length === 0) {
      LogError('GP_PRODUCT_UNAVAILABLE', { sku: subDetails?.sku });
      if (onGoogleBillingResult) {
        onGoogleBillingResult(
          googleSubDetails,
          {
            success: false,
            cancelled: false,
            error: { code: 'PRODUCT_UNAVAILABLE', message: 'Product not available' },
          },
          null,
        );
      }
      return;
    }

    let offerToken = "";

    if (
      products &&
      products[0] &&
      products[0].subscriptionOfferDetails &&
      products[0].subscriptionOfferDetails.length > 0
    ) {
      offerToken = products[0].subscriptionOfferDetails[0].offerToken;
    }

    LogData('GP_GET_SUBS_RESULT', {
      sku: subDetails?.sku,
      count: Array.isArray(products) ? products.length : -1,
      productId: products?.[0]?.productId,
      offers: products?.[0]?.subscriptionOfferDetails?.length ?? 0,
      hasOfferToken: !!offerToken,
      // full Play response helps diagnose missing SKU / offer
      products,
    });

    LogData('GP_REQUEST_SUB', {
      sku: subDetails?.sku,
      hasOfferToken: !!offerToken,
    });
    await subscribe(subDetails.sku, offerToken);
  } catch (err) {
    LogError('GP_SUBSCRIBEWITHSKU_FAIL', {
      sku: subDetails?.sku,
      error: err,
    });
    if (onGoogleBillingResult) {
      onGoogleBillingResult(
        googleSubDetails,
        {
          success: false,
          cancelled: (err as any)?.code === 'E_USER_CANCELLED',
          error: err,
        },
        null,
      );
    }
  }
};

//  export const subscribe = async (sku: string, offerToken: string | undefined) => {
//     try {

//       await requestSubscription({
//         sku,
//         ...(offerToken && {subscriptionOffers: [{sku, offerToken}]}),
//       });
//     } catch (err) {
//     }
//   };

export const subscribe = async (sku, offerToken) => {
  try {
    LogData('GP_REQUEST_SUBSCRIPTION_CALL', {
      sku,
      hasOfferToken: !!offerToken,
    });
    await requestSubscription({
      sku,
      ...(offerToken && {
        subscriptionOffers: [{ sku, offerToken }],
      }),
    });
    LogData('GP_REQUEST_SUBSCRIPTION_RETURNED', { sku });
  } catch (err) {
    LogError('GP_REQUEST_SUBSCRIPTION_FAIL', { sku, error: err });
    if (onGoogleBillingResult) {
      onGoogleBillingResult(
        googleSubDetails,
        {
          success: false,
          cancelled: (err as any)?.code === 'E_USER_CANCELLED',
          error: err,
        },
        null,
      );
    }
  }
};

export const purchaseIOS = async (paramData: any, resultCallback: any) => {
  try {
    onIOSBillingResult = resultCallback;
    IOSSubDetails = paramData;

    const skuss = [paramData.sku];
    const products = await getSubscriptions({
      skus: skuss,
    });

    await requestSubscription({
      sku: paramData.sku,
      andDangerouslyFinishTransactionAutomaticallyIOS: false,
    });
  } catch (error) {
    if (onIOSBillingResult) {
      onIOSBillingResult(
        IOSSubDetails,
        {
          success: false,
          cancelled: false,
          error: error,
        },
        null,
      );
    }
  }
};

export function getActiveGooglePurchases(callback: any) {
  try {
    const availpush = getAvailablePurchases({
      alsoPublishToEventListener: false,
      automaticallyFinishRestoredTransactions: false,
      onlyIncludeActiveItems: true,
    });
    availpush
      .then(
        (repp) => {
          try {
            const respp = notifyTransactionGoogle(API_GOOGLE_SUB_SYNC, repp);
            respp
              .then(
                (ressss) => {
                  try {
                    callback();
                  } catch (error) {
                    LogError(
                      "IAPHelper getActiveGooglePurchases notifyTransactionGoogle inside catch error",
                      error,
                    );
                  }
                },
                (isRejected) => {
                  callback();
                },
              )
              .catch((error) => {
                callback();
              });
          } catch (error) {
            callback();
            LogError(
              "IAPHelper getActiveGooglePurchases getAvailablePurchases inside catch error",
              error,
            );
          }
        },
        (isRejected) => {
          callback();
        },
      )
      .catch((error) => {
        callback();
      });
  } catch (error) {
    LogError(
      "IAPHelper getActiveGooglePurchases getAvailablePurchases outside catch error",
      error,
    );
    callback();
  }
}

export function initIap() {
  try {
   if (Platform.OS === 'ios') {
      setup({ storekitMode: 'STOREKIT_HYBRID_MODE' });
    }

    initConnection().then(() => {
      try {
        LogData('GP_IAP_CONNECTED', { platform: Platform.OS });
        const availpush = getAvailablePurchases({
          alsoPublishToEventListener: false,
          automaticallyFinishRestoredTransactions: false,
          onlyIncludeActiveItems: true,
        });
  
        availpush.then((repp) => {
          try {
            if (Platform.OS === 'ios') {
              notifyTransactionIOS(API_IOS_SUB_SYNC, repp);
            } else {
              notifyTransactionGoogle(API_GOOGLE_SUB_SYNC, repp);
            }
          } catch (error) {
            LogError(
              "IAPHelper initIap getAvailablePurchases availpush inside catch error",
              error,
            );
          }
        });

        flushFailedPurchasesCachedAsPendingAndroid()
          .catch((reason) => {
            LogError('GP_FLUSH_PENDING_FAIL', reason);
          })
          .then((onstatus) => {
            try {
              purchaseUpdateSubscription = purchaseUpdatedListener(
                (purchase: SubscriptionPurchase | ProductPurchase) => {
                  const receipt = purchase.transactionReceipt;
                  LogData('GP_PURCHASE_UPDATED', {
                    productId: (purchase as any)?.productId,
                    hasReceipt: !!receipt,
                  });
                  if (receipt) {
                    if (onGoogleBillingResult) {
                      const receiptDownloadcalback = async (
                        status: number,
                        isConsumable: boolean,
                      ) => {
                        try {
                          if (status == 1) {
                            const result = await finishTransaction({
                              purchase: purchase,
                              isConsumable: isConsumable,
                            });
                          } else if (status == 0) {
                          }
                        } catch (error) {}
                      };

                      onGoogleBillingResult(
                        googleSubDetails,
                        receipt,
                        receiptDownloadcalback,
                      );
                    }

                    if (Platform.OS === 'ios' && onIOSBillingResult) {
                      const receiptDownloadcalback = async (
                        status: number,
                        isConsumable: boolean,
                      ) => {
                        try {
                          if (status == 1) {
                            const result = await finishTransaction({
                              purchase: purchase,
                              isConsumable: isConsumable,
                            });
                          } else if (status == 0) {
                          }
                        } catch (error) {}
                      };

                      onIOSBillingResult(
                        IOSSubDetails,
                        JSON.stringify(purchase),
                        receiptDownloadcalback,
                      );
                    }
                  }
                },
              );

              // purchaseErrorSubscription = purchaseErrorListener(
              //   (error: PurchaseError) => {
              //     try {
              //       if (onGoogleBillingResult) {
              //         if (error) {
              //           onGoogleBillingResult(
              //             googleSubDetails,
              //             JSON.stringify(error),
              //             null,
              //           );
              //         } else {
              //           const failed = { error: "Something Went Wrong!" };
              //           onGoogleBillingResult(
              //             googleSubDetails,
              //             JSON.stringify(failed),
              //             null,
              //           );
              //         }
              //       }
              //     } catch (error) {
              //       LogError("IAPHelper", error);
              //     }

              //     // {"code": "E_ALREADY_OWNED", "debugMessage": "", "message": "You already own this item.", "responseCode": 7}
              //   },
              // );
              purchaseErrorSubscription = purchaseErrorListener(
  (error) => {
    try {
      LogError('GP_PURCHASE_ERROR', {
        code: error?.code,
        message: error?.message,
        responseCode: error?.responseCode,
        debugMessage: (error as any)?.debugMessage,
        error,
      });
      if (onGoogleBillingResult) {
        onGoogleBillingResult(
          googleSubDetails,
          {
            success: false,
            cancelled:
              error?.code === "E_USER_CANCELLED" ||
              error?.responseCode === 1,
            error,
          },
          null
        );
      }
      if (Platform.OS === 'ios' && onIOSBillingResult) {
        onIOSBillingResult(
          IOSSubDetails,
          {
            success: false,
            cancelled:
              error?.code === "E_USER_CANCELLED" ||
              error?.responseCode === 1,
            error,
          },
          null
        );
      }
    } catch (e) {
      LogError("IAPHelper purchaseErrorListener", e);
    }
  }
);
            } catch (error) {
              LogError(
                "IAPHelper initIap flushFailedPurchasesCachedAsPendingAndroid catch error",
                error,
              );
            }
          });
      } catch (error) {
        LogError("IAPHelper initIap initConnection inside catch error", error);
      }
    }).catch((error) => {
      LogError('GP_IAP_CONNECT_FAIL', error);
    });
  } catch (error) {
    LogError('GP_INIT_IAP_OUTER_FAIL', error);
  }
}

// export function invokeRazorpay(paymentConfig: any, resultCalback: any) {
//   try {
//     RazorpayCheckout.open(paymentConfig)
//       .then((data) => {
//         try {
//           resultCalback(data);
//         } catch (error) {
//           LogError(
//             "IAPHelper invokeRazorpay RazorpayCheckout inside catch error",
//             error,
//           );
//         }

//         // handle success
//         //alert(`Success: ${data.razorpay_payment_id}`);
//       })
//       .catch((error) => {
//         resultCalback(error.error);
//         // handle failure
//         // alert(`Error: ${error.code} | ${error.description}`);
//       });
//   } catch (error) {}
// }


// Native Standard Checkout (no-UPI path).
export function invokeRazorpay(paymentConfig: any, resultCalback: any) {
  try {
    LogData("invokeRazorpay open", {
      hasKey: !!(paymentConfig && paymentConfig.key),
      hasSub: !!(paymentConfig && paymentConfig.subscription_id),
      hasOrder: !!(paymentConfig && paymentConfig.order_id),
    });
    RazorpayCheckout.open(paymentConfig)
      .then((data) => {
        try {
          resultCalback(data);
        } catch (error) {
          LogError("IAPHelper invokeRazorpay RazorpayCheckout inside catch error", error);
        }
      })
      .catch((error) => {
        resultCalback(error?.error ? { error: error.error } : { error });
      });
  } catch (error) {
    LogError("IAPHelper invokeRazorpay RazorpayCheckout outside catch error", error);
    resultCalback({ error });
  }
}
